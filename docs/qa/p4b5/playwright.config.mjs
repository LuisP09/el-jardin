import {resolve} from 'node:path';
import base from '../../../playwright.config.mjs';
export default {...base,webServer:{...base.webServer,cwd:process.cwd()},testDir:'.',testMatch:'pause.spec.mjs',projects:[{name:'pause-probe-412',use:{viewport:{width:412,height:915},isMobile:true,hasTouch:true}}],outputDir:resolve('test-results/p4b5-pause'),reporter:[['list'],['json',{outputFile:resolve('test-results/p4b5-pause/results.json')}]]};
