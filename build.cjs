'use strict';
// 執行 node build.cjs。只使用 Node.js 內建模組，沒有網路請求。
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { readable, esc, mapProblem } = require('./src/maps.js');

const read = (file) =>
  fs.readFileSync(path.join(__dirname, 'src', file), 'utf8').replace(/^\uFEFF/, '').trim();

const plan = JSON.parse(read('trip.json'));
const nonempty = (v) => typeof v === 'string' && v.trim().length > 0;
if (!nonempty(plan.title) || !Array.isArray(plan.days) || plan.days.length === 0) {
  throw new Error('請填寫 title 和至少一天的 days。');
}
if (plan.date && (!/^\d{4}-\d\d-\d\d$/.test(plan.date) ||
    isNaN(Date.parse(plan.date)) || new Date(plan.date).toISOString().slice(0, 10) !== plan.date)) {
  throw new Error('date 需為有效的 YYYY-MM-DD 日期，也可以留空。');
}
for (const [index, day] of plan.days.entries()) {
  if (!nonempty(day.title) || !Array.isArray(day.stops)) {
    throw new Error('請檢查第 ' + (index + 1) + ' 天的 title 和 stops。');
  }
  for (const [n, place] of day.stops.entries()) {
    if (!place || !/^([01]\d|2[0-3]):[0-5]\d$/.test(place.time) || !nonempty(place.name)) {
      throw new Error('第 ' + (index+1) + ' 天第 ' + (n+1) + ' 站需要 HH:MM 和地點名稱。');
    }
    const problem = mapProblem(place);
    if (problem) {
      throw new Error('第 ' + (index+1) + ' 天第 ' + (n+1) + ' 站「' + place.name + '」' + problem);
    }
  }
  day.stops.sort((a, b) => a.time.localeCompare(b.time));
}

// 預設行程改變時，使用新的本機儲存識別碼，讓讀者看見更新版。
plan.id = 'trip-' + crypto.createHash('sha256').update(JSON.stringify(plan)).digest('hex').slice(0,16);
const parts = {
  TITLE: esc(plan.title),
  STYLE: read('style.css'),
  COVER: read('cover.svg'),
  DATA: JSON.stringify(plan, null, 2).replace(/</g, '\\u003c'),
  PAPER: readable(plan),
  JS: read('maps.js') + '\n\n' + read('app.js')
};
const output = read('template.html').replace(/@@([A-Z]+)@@/g, (marker, key) => {
  if (!Object.hasOwn(parts, key)) throw new Error('不明的範本標記 ' + marker);
  return parts[key];
});
const dir = path.join(__dirname, 'dist');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'index.html'), output + '\n', 'utf8');
console.log('已建立 dist/index.html。原本的 index.html 不會被覆蓋。');
