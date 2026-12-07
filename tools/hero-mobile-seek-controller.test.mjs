import assert from 'node:assert/strict';
import { createSeekController } from '../theme/rp-usados/src/scripts/hero-v2/mobile-seek-controller.js';
let next = 0;
const frames = new Map();
globalThis.requestAnimationFrame = fn => { frames.set(++next, fn); return next; };
globalThis.cancelAnimationFrame = id => frames.delete(id);
function paint() { const pending = [...frames.values()]; frames.clear(); pending.forEach(fn => fn()); }
class Video extends EventTarget {
  readyState = 0; duration = NaN; seeking = false; dataset = {src:'test.mp4'};
  time = 0; callbacks = new Map(); sequence = 0; assignments = [];
  get currentTime() { return this.time; }
  set currentTime(t) { this.assignments.push(t); this.time=t; this.seeking=true; }
  requestVideoFrameCallback(fn) { this.callbacks.set(++this.sequence,fn); return this.sequence; }
  cancelVideoFrameCallback(id) { this.callbacks.delete(id); }
  load() {} pause() {} removeAttribute() {}
  loaded() { this.readyState=4; this.duration=3; this.dispatchEvent(new Event('loadeddata')); }
  present(t) { const callbacks=[...this.callbacks.values()]; this.callbacks.clear(); callbacks.forEach(fn=>fn(0,{mediaTime:t,processingDuration:0})); }
  finish() { this.seeking=false; this.dispatchEvent(new Event('seeked')); }
}
const video = new Video(), attributes = new Set();
const diagnostics = {seeks:0,presentations:[],seekLatencies:[]};
const controller = createSeekController(video,{setAttribute:k=>attributes.add(k),removeAttribute:k=>attributes.delete(k)},diagnostics,e=>{throw Error(e);},()=>true);
controller.setProgress(.2); controller.setProgress(.8); video.loaded(); paint();
assert.equal(video.assignments.length,0,'Restored scroll waits for first presented frame');
video.present(0); paint();
assert.equal(video.assignments.length,1,'Progress updates coalesce into one seek per RAF');
controller.setProgress(.9); controller.setProgress(.3); paint();
assert.equal(video.assignments.length,1,'Only one outstanding seek');
video.finish(); paint();
assert.equal(video.assignments.length,2,'Decoder completion releases latest target without waiting for a stale compositor frame');
assert.equal(video.assignments[1],27/30+.001,'Latest target wins');
video.present(71/30);
assert(!attributes.has('data-presented'),'Stale frame cannot reveal video');
video.finish(); video.present(27/30); paint();
assert(attributes.has('data-presented'),'Only presented target reveals video');
controller.setProgress(1); paint();
assert.equal(diagnostics.targetTime,89/30,'Full duration maps to final frame of 90 real frames');
video.finish(); video.present(89/30); paint();
controller.setProgress(0); paint();
assert.equal(video.assignments.at(-1),0,'Reverse scroll reaches first frame');
video.finish(); video.present(0); paint();
controller.suspend(true); controller.setProgress(.7); paint();
const count=video.assignments.length;
controller.suspend(false); paint();
assert.equal(video.assignments.length,count+1,'Resume seeks latest progress');
controller.setProgress(.4); controller.dispose(); paint();
assert.equal(video.callbacks.size,0,'Dispose cancels presentation observer');
assert.equal(frames.size,0,'Dispose cancels scheduled seeks');
console.log('Mobile RAF: 12 seeking, presentation, reverse and cleanup assertions passed');
