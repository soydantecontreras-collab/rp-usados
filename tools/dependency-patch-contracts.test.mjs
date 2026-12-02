/** Caller-level contracts for the scoped development-only security patches. */
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import fs from 'node:fs';
import {mkdir,mkdtemp,writeFile,readFile,rm,realpath} from 'node:fs/promises';
import {resolve,relative,isAbsolute} from 'node:path';
import {once} from 'node:events';

const root=resolve(import.meta.dirname,'..'),base=resolve(root,'tools/.preview');
const themeRequire=createRequire(resolve(root,'theme/rp-usados/package.json'));
const archiveRequire=createRequire(themeRequire.resolve('archiver'));
const utilityRequire=createRequire(archiveRequire.resolve('archiver-utils'));
const glob=utilityRequire('glob'),globRequire=createRequire(utilityRequire.resolve('glob'));
const {escape,Minimatch}=globRequire('minimatch');
const toolsRequire=createRequire(resolve(root,'tools/package.json'));
const cliRequire=createRequire(toolsRequire.resolve('@wp-playground/cli'));
const storageRequire=createRequire(cliRequire.resolve('@wp-playground/storage'));
const phpRequire=createRequire(cliRequire.resolve('@php-wasm/node'));
const bridgeRequire=createRequire(cliRequire.resolve('@php-wasm/xdebug-bridge'));
const xmlRequire=createRequire(cliRequire.resolve('@php-wasm/cli-util'));

async function sandbox(run){
  await mkdir(base,{recursive:true});
  const dir=await mkdtemp(resolve(base,'dependency-patches-'));
  try{return await run(dir);}finally{
    const path=relative(await realpath(base),await realpath(dir));
    assert(path.startsWith('dependency-patches-')&&!path.startsWith('..')&&!isAbsolute(path));
    await rm(dir,{recursive:true,force:true});
  }
}

test('glob ignore preprocessing is bounded and escaped names remain literal',async()=>sandbox(async dir=>{
  await writeFile(resolve(dir,'qa.txt'),'QA LOCAL');
  const amplified=Array.from({length:14},(_,i)=>`**/../x${i}/y${i}`).join('/');
  assert.throws(()=>glob.sync('*',{cwd:dir,ignore:[amplified]}),{name:'RangeError',message:/too many patterns/});
  const literal='unit{a,b}[1](test).php';
  const matcher=new Minimatch(escape(literal,{magicalBraces:true}));
  assert(matcher.match(literal));
  assert(!matcher.match('unita1(test).php'));
}));

test('patched isomorphic-git preserves real local init/add/commit/checkout',async()=>sandbox(async dir=>{
  const git=storageRequire('isomorphic-git');
  await git.init({fs,dir,defaultBranch:'qa'});
  await writeFile(resolve(dir,'qa.txt'),'SYNTHETIC LOCAL CONTRACT');
  await git.add({fs,dir,filepath:'qa.txt'});
  const oid=await git.commit({fs,dir,message:'QA LOCAL',author:{name:'QA LOCAL',email:'qa@example.invalid'}});
  assert.match(oid,/^[a-f0-9]{40}$/);
  await git.checkout({fs,dir,ref:'qa',force:true});
  assert.equal(await readFile(resolve(dir,'qa.txt'),'utf8'),'SYNTHETIC LOCAL CONTRACT');
  assert.equal((await git.readCommit({fs,dir,oid})).commit.message.trim(),'QA LOCAL');
}));

test('both Playground ws callers preserve loopback echo and automatic pong',{timeout:10000},async t=>{
  assert.equal(phpRequire.resolve('ws'),bridgeRequire.resolve('ws'));
  const {WebSocket,WebSocketServer}=phpRequire('ws');
  const server=new WebSocketServer({host:'127.0.0.1',port:0});
  let client;
  try{
    await once(server,'listening',{signal:t.signal});
    server.on('connection',socket=>socket.on('message',(data,binary)=>socket.send(data,{binary})));
    client=new WebSocket(`ws://127.0.0.1:${server.address().port}`);
    await once(client,'open',{signal:t.signal});
    const message=once(client,'message',{signal:t.signal});client.send('QA LOOPBACK');
    assert.equal((await message)[0].toString(),'QA LOOPBACK');
    const pong=once(client,'pong',{signal:t.signal});client.ping('QA');
    assert.equal((await pong)[0].toString(),'QA');
  }finally{
    client?.terminate();for(const socket of server.clients)socket.terminate();
    await new Promise(done=>server.close(done));
  }
});

test('patched XML parser/builder retains attributes and rejects invalid XML',()=>{
  const {XMLParser,XMLBuilder,XMLValidator}=xmlRequire('fast-xml-parser');
  const xml=new XMLBuilder({ignoreAttributes:false}).build({vehicle:{'@_state':'QA_LOCAL',name:'unit & test'}});
  assert.equal(XMLValidator.validate(xml),true);
  const data=new XMLParser({ignoreAttributes:false}).parse(xml);
  assert.equal(data.vehicle['@_state'],'QA_LOCAL');
  assert.equal(data.vehicle.name,'unit & test');
  assert.notEqual(XMLValidator.validate('<vehicle state="QA></vehicle>'),true);
});
