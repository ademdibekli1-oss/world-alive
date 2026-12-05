const fs = require('node:fs');
const html = fs.readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)];
if (scripts.length !== 1) throw new Error('Expected exactly one inline game script');
new Function(scripts[0][1]);
const required = ['view-government', 'view-conflicts', 'view-countries', 'view-ai'];
for (const id of required) if (!html.includes('id="' + id + '"')) throw new Error('Missing game view: ' + id);
console.log('Frontend syntax and required game panels verified.');
