import base from '../p4b1/playwright.config.mjs';
import {resolve} from 'node:path';
export default {...base,testDir:resolve('docs/qa/p4b1'),outputDir:resolve('test-results/p4b2-prototype'),reporter:[['list'],['json',{outputFile:resolve('test-results/p4b2-prototype/results.json')}]],use:{...base.use,baseURL:'http://127.0.0.1:4331'},webServer:{...base.webServer,command:'python -u -X utf8 docs/prototypes/clear-wings/serve.py --port 4331',url:'http://127.0.0.1:4331/docs/prototypes/clear-wings/'}};
