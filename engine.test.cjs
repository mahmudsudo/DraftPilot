const assert=require('node:assert/strict');
const {rank}=require('./engine.js');
assert.equal(rank('Mid','Ahri, Lux','Protection')[0].name,'Orianna');
assert.equal(rank('Top','','Engage')[0].tag,'Engage');
assert.deepEqual(rank('Mid','Ahri, Lux, Orianna'),[]);
assert.throws(()=>rank('Unknown',''));
console.log('Draft ranking tests passed');
