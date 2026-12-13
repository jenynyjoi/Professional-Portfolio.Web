const fs = require('fs');
fs.rmSync('public', { recursive: true, force: true });
fs.mkdirSync('public');
['index.html', 'assets', 'dist'].forEach(p => fs.cpSync(p, 'public/' + p, { recursive: true }));
console.log('public/ is ready');