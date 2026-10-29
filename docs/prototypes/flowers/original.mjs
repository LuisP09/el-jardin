// Frozen P3-B.1 baseline, not loaded by the game.
export function bloomSVG(type, stage = 3) {
  const daisy = type === 'daisy';
  if (stage === 1) return '<g class="seedling"><ellipse cy="7" rx="18" ry="5" fill="#3d352d" opacity=".3"/><path d="M-4 4Q-8-9 2-7Q10-4 5 5Z" fill="#bd9560"/><path d="M-2-3L2 3" stroke="#e9c997" stroke-width="1.5"/></g>';
  if (stage === 2) return '<g class="seedling"><ellipse cy="8" rx="17" ry="4" fill="#3d352d" opacity=".2"/><path d="M0 8Q-2-5 1-15" fill="none" stroke="#65965d" stroke-width="3"/><path d="M0-4Q-25-24-16-25Q0-29 0-4M1-12Q23-34 25-21Q23-9 1-12" fill="#91b779"/><path d="M0-4L-14-21M1-12L20-23" stroke="#bfd19a" fill="none"/></g>';
  const count = daisy ? 12 : 16;
  return `<g class="flower-stem"><ellipse cy="9" rx="19" ry="5" fill="#3d352d" opacity=".15"/><path d="M0 8Q-5-25 0-52" fill="none" stroke="#6c965c" stroke-width="3"/><path d="M-1-15Q-31-36-25-20Q-20-8-1-15M-1-31Q25-53 24-34Q17-25-1-31" fill="#87a86a"/><path d="M-1-15L-22-23M-1-31L20-38" stroke="#b1c28b" fill="none"/>${Array.from({ length: count }, (_, i) => `<ellipse cy="-68" rx="${daisy ? 4 : 5}" ry="${daisy ? 13 : 15}" fill="${daisy ? (i % 2 ? '#fff8e6' : '#e9e8d6') : (i % 2 ? '#ecc35b' : '#dba746')}" transform="rotate(${i * 360 / count} 0 -51)"/>`).join('')}<circle cy="-51" r="${daisy ? 7 : 12}" fill="${daisy ? '#d8b14b' : '#71513b'}"/><circle cy="-53" cx="-2" r="${daisy ? 3 : 7}" fill="${daisy ? '#eacb6c' : '#906b43'}"/>${daisy ? '' : '<g fill="#c49654"><circle cx="-4" cy="-55" r="1.2"/><circle cx="3" cy="-58" r="1.2"/><circle cx="4" cy="-49" r="1.2"/><circle cx="-3" cy="-47" r="1.2"/></g>'}</g>`;
}

