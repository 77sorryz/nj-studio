const assert = require("node:assert/strict");
const {buildSync} = require("esbuild");
const {beats,frames} = require("./splice.json");
const {outputFiles} = buildSync({
  entryPoints:["../../engine/primitives/ui_choreography/contactTrack.ts"],
  format:"cjs", platform:"node", write:false
});
const api = {};
new Function("module",outputFiles[0].text)(api);
const track = api.exports.contactTrack;
const contacts = beats.map((frame,i)=>({frame,target:[210+220*i,1440],bend:-.57,dwell:90}));
const at = track([890,1520],contacts);
for(const {target,frame,dwell} of contacts){
  for(let f=frame; f<=frame+dwell; f++) assert.deepEqual(at(f),target);
}
for(let f=frames-1; f>=0; f--) assert.ok(at(f).every(Number.isFinite));
assert.throws(()=>track([0,0],[contacts[0],contacts[0]]));
assert.throws(()=>track([0,0],[{...contacts[0],target:[NaN,0]}]));
assert.throws(()=>track([0,0],[contacts[0],{...contacts[1],frame:100}]));
console.log("Cursor contacts, dwell and invalid inputs passed");
