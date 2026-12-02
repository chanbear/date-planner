const fs=require('fs');
const src=fs.readFileSync('index.src.html','utf8');
const data=fs.readFileSync('places.json','utf8');
JSON.parse(data);
const json=JSON.stringify(JSON.parse(data)).replace(/</g,'\u003c');
const out=src.replace('__PLACES__',()=>json);
fs.writeFileSync('index.html',out);
console.log('built',out.length,'bytes');
// syntax check of the page script
const m=out.match(/<script>([\s\S]*?)<\/script>/);
new Function(m[1]);
console.log('script parses');
