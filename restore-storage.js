// Synchronous startup barrier: must run before any game script reads or writes saves.
// The public save/backup formats are unchanged; this single private record is a WAL.
(() => {
  const JOURNAL = 'isis-restore-pending-v1';
  const KEYS = ['isis-game-v2', 'jardin-flores', 'isis-peliculas'];
  const BLOCKED = 'No pude completar o comprobar la recuperación de tu jardín. Para proteger tus datos, no guardaré cambios. Vuelve a abrir el jardín para reintentar; no borres los datos del sitio.';
  let blocked = true, notice = '';
  const store = () => globalThis.localStorage;
  const verify = (storage, values) => {
    for (const key of KEYS) if (storage.getItem(key) !== values[key]) throw Error('Verification failed');
  };
  const decode = raw => {
    const record = JSON.parse(raw);
    if (record?.version !== 1 || !record.previous || Array.isArray(record.previous) ||
        Object.keys(record.previous).length !== KEYS.length ||
        !KEYS.every(key => Object.hasOwn(record.previous, key) &&
          (record.previous[key] === null || typeof record.previous[key] === 'string'))) throw Error('Invalid recovery record');
    return record.previous;
  };
  function removeVerifiedRecord(storage) {
    storage.removeItem(JOURNAL);
    if (storage.getItem(JOURNAL) !== null) throw Error('Recovery record remains');
  }
  function recover() {
    blocked = true;
    try {
      const storage = store(), raw = storage.getItem(JOURNAL);
      if (raw === null) { blocked = false; return {ok: true, recovered: false}; }
      const previous = decode(raw);
      // Remove keys previously absent first; this can also release space for rollback.
      for (const key of KEYS.filter(key => previous[key] === null)) {
        if (storage.getItem(key) !== null) storage.removeItem(key);
        if (storage.getItem(key) !== null) throw Error('Rollback removal failed');
      }
      for (const key of KEYS.filter(key => previous[key] !== null)) {
        if (storage.getItem(key) !== previous[key]) storage.setItem(key, previous[key]);
        if (storage.getItem(key) !== previous[key]) throw Error('Rollback write failed');
      }
      verify(storage, previous);
      removeVerifiedRecord(storage);
      blocked = false;
      notice = 'Recuperé y comprobé el jardín anterior. La restauración interrumpida no se ha aplicado.';
      return {ok: true, recovered: true};
    } catch { return {ok: false, pending: true, message: BLOCKED}; }
  }
  function ready() {
    if (blocked) return false;
    try {
      // A pending operation started by another current-version tab also blocks this one.
      if (store().getItem(JOURNAL) !== null) blocked = true;
    } catch { blocked = true; }
    return !blocked;
  }
  function restore(changes) {
    if (!ready()) return {ok: false, pending: true, message: BLOCKED};
    if (!changes || typeof changes['isis-game-v2'] !== 'string' ||
        Object.keys(changes).some(key => !KEYS.includes(key) || typeof changes[key] !== 'string')) {
      return {ok: false, message: 'La copia no es compatible. Tu jardín no se ha sustituido.'};
    }
    blocked = true;
    let storage, started = false;
    try {
      storage = store();
      const previous = Object.fromEntries(KEYS.map(key => [key, storage.getItem(key)]));
      const raw = JSON.stringify({version: 1, previous});
      // Capacity check by actual reservation, before touching any destination key.
      storage.setItem(JOURNAL, raw);
      if (storage.getItem(JOURNAL) !== raw) throw Error('Recovery reservation not verified');
      started = true;
      const target = {...previous, ...changes};
      for (const key of KEYS) {
        if (target[key] !== previous[key]) {
          storage.setItem(key, target[key]);
          if (storage.getItem(key) !== target[key]) throw Error('Destination write not verified');
        }
      }
      verify(storage, target);
    } catch {
      const recovery = recover();
      if (!recovery.ok || (started && !recovery.recovered)) {
        blocked = true;
        return {ok: false, pending: true, message: BLOCKED};
      }
      return {ok: false, recovered: recovery.recovered, message: recovery.recovered
        ? 'No pude aplicar la copia. Comprobé que el jardín anterior sigue intacto. Puedes intentarlo de nuevo.'
        : 'No pude preparar la recuperación. No se ha comenzado a sustituir tu jardín.'};
    }
    // Destination is verified. A cleanup error must not initiate rollback after the
    // evidence might already have been removed. Startup will inspect what remains.
    try { removeVerifiedRecord(storage); }
    catch { return {ok: false, pending: true, message: BLOCKED}; }
    // Keep the old in-memory game from saving until the caller reloads the page.
    return {ok: true, message: 'Copia aplicada y comprobada. El jardín volverá a abrirse.'};
  }
  // Read-only export view. Never recover, remove evidence, write or unlock here.
  function readSnapshot() {
    const unavailable = {ok: false, message: 'No pude comprobar una copia completa de tus datos guardados. No se ha solicitado esa descarga. Puedes volver a abrir el jardín para reintentar o rescatar solo el paseo en memoria con la opción parcial.'};
    try {
      const storage = store(), raw = storage.getItem(JOURNAL);
      if (raw !== null) {
        const values = {...decode(raw)};
        if (storage.getItem(JOURNAL) !== raw) return unavailable;
        return {ok: true, source: 'previous', gameKey: 'isis-game-v2', values};
      }
      if (blocked) return unavailable;
      const read = () => {
        const primary = storage.getItem('isis-game-v2');
        return {gameKey: primary === null ? 'isis-game-v1' : 'isis-game-v2', values: {
          'isis-game-v2': primary === null ? storage.getItem('isis-game-v1') : primary,
          'jardin-flores': storage.getItem('jardin-flores'),
          'isis-peliculas': storage.getItem('isis-peliculas')
        }};
      };
      const first = read(), second = read();
      if (JSON.stringify(first) !== JSON.stringify(second) || storage.getItem(JOURNAL) !== null) return unavailable;
      return {ok: true, source: 'stored', ...first};
    } catch { return unavailable; }
  }
  globalThis.gardenStorage = Object.freeze({
    restore, readSnapshot,
    get blocked() { return !ready(); },
    get message() { return BLOCKED; },
    get notice() { return notice; }
  });
  recover();
})();
