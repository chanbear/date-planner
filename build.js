// index.src.html + places.json + photos.json -> index.html (장소 데이터와 사진 크레딧을 페이지 안에 끼워 넣는다)
const fs = require('fs');
const src = fs.readFileSync('index.src.html', 'utf8');
const data = JSON.parse(fs.readFileSync('places.json', 'utf8'));
const photos = fs.existsSync('photos.json') ? JSON.parse(fs.readFileSync('photos.json', 'utf8')) : {};
for (const p of data.places) if (photos[p.id]) p.photo = photos[p.id];
const json = JSON.stringify(data).replace(/</g, '\\u003c');
const out = src.replace('__PLACES__', () => json);
fs.writeFileSync('index.html', out);
const m = out.match(/<script>([\s\S]*?)<\/script>/);
new Function(m[1]); // 문법 검사
console.log('built', out.length, 'bytes; photos', data.places.filter(p => p.photo).length, '/', data.places.length);
