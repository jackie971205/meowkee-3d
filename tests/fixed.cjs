// Create the native test environment without browser entropy API. The
// original staff module then uses its Date.now fallback to draw seed71.
// Keep that source constant for the test only. Active game time and
// animation ticks still follow the existing deterministic game harness.
const seed=Number(process.argv[4]);
if(!Number.isInteger(seed))throw new Error('Missing run id');
const boardTime=1798000000000+seed;
Object.defineProperty(globalThis,'crypto',{configurable:true,value:undefined});
Date.now=()=>boardTime;
console.log('Fixed recruitment environment',boardTime,boardTime>>>0);

