import base from '../../../playwright.config.mjs';
export default {...base,testDir:process.cwd()+'/tests/e2e',workers:1,webServer:{...base.webServer,reuseExistingServer:true},outputDir:'test-results/p5c5-focused',reporter:[['list']]};
