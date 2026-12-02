import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
const child=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:'38991'},stdio:'ignore'});
after(()=>child.kill());
test('serves the app and rejects unlisted files',async()=>{let response;for(let i=0;i<30;i++){try{response=await fetch('http://localhost:38991/');break;}catch{await new Promise(r=>setTimeout(r,50));}}assert.ok(response);assert.equal(response.status,200);assert.match(await response.text(),/Mentor Conversations/);const js=await fetch('http://localhost:38991/app.js');assert.equal(js.status,200);assert.match(js.headers.get('content-type'),/javascript/);const missing=await fetch('http://localhost:38991/README.md');assert.equal(missing.status,404);});
