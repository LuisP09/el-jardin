import {resolve} from 'node:path';
import base from '../../../playwright.config.mjs';
export default {...base,webServer:{...base.webServer,cwd:process.cwd()},testDir:'.',testMatch:'adversarial.spec.mjs',projects:[{name:'river-driver-adversarial',use:{viewport:{width:390,height:844},hasTouch:true,isMobile:true}}],outputDir:resolve('test-results/p4a2-adversarial'),reporter:[['list'],['json',{outputFile:resolve('test-results/p4a2-adversarial/results.json')}]]};
