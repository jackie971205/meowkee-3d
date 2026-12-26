// Simulate a broad sideways thumb drift after the final boost. Retain fresh keyboard and distant clicks.
const fs=require('node:fs');
const test=fs.readFileSync('tests/flurry-0550.cjs','utf8')
 .replace('const drift=[0,1,-3,17,-20,7,0,-11]', 'const drift=[0,1,-3,17,-54,56,0,-11]')
 .replace('victim=i%7===5?lens:i%7===6&&extra?target:ledger','victim=Math.abs(dx)>42?ledger:i%7===5?lens:i%7===6&&extra?target:ledger');
new Function('require','__filename',test)(require,__filename);
