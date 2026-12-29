'use strict';
// 網頁和打包程式共用的文字處理、圖示、Google 地圖及純閱讀模式。

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
spark:'M10 3c1.2 6.5 2 7.7 8 9-6 1.3-6.8 2.5-8 9-1.2-6.5-2-7.7-8-9 6-1.3 6.8-2.5 8-9ZM19 1v6m-3-3h6m-2 12v5m-2.5-2.5h5',
save:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
pen:'M3 21l4.7-1L20 7.7a2.7 2.7 0 0 0-3.8-3.8L4 16.3 3 21ZM14 6l4 4',
pin:'M19.5 10C19.5 15 12 22 12 22S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
go:'m20.7 3.3-7.1 17.3-3.1-7.1-7.1-3.1Z',
route:'M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM9 6h8.5a3 3 0 0 1 0 6h-11a3 3 0 0 0 0 6H15',
plus:'M12 5v14M5 12h14',x:'M5 5l14 14M5 19 19 5',tick:'m5 12 5 5 9-10',
date:'M6 5h12q3 0 3 3v10q0 3-3 3H6q-3 0-3-3V8q0-3 3-3ZM7 3v4m10-4v4M3 11h18',
copy:'M10 8h9q2 0 2 2v10q0 2-2 2h-9q-2 0-2-2V10q0-2 2-2ZM15 4V2H3v14h1'
};
const icon=k=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';

const qty=t=>t.days.reduce((n,d)=>n+d.stops.length,0);


// 建立 Google Maps URL。URLSearchParams 會處理中文、空白及特殊符號。
function maps(action,options){
 const url=new URL('https://www.google.com/maps/'+action+'/');
 url.search=new URLSearchParams({api:'1',...options}).toString();
 return url.href;
}

// 接受 Google 地圖的單一地點分享連結，不接受一般網頁與整段路線。
function validLink(value) {
  if (typeof value !== 'string' || value.length > 2048 ||
      !/^https:\/\//i.test(value) || /[\s\\]/.test(value)) return false;
  try {
    const u = new URL(value);
    if (u.username || u.password || u.port) return false;
    const host = u.hostname;
    const path = u.pathname;
    if (host === 'maps.app.goo.gl') return /^\/[\w-]+\/?$/.test(path);
    if (host === 'goo.gl') return /^\/maps\/[\w-]+\/?$/.test(path);
    if (!/^(?:www\.|maps\.)?google\.(?:com|com\.tw|co\.jp|com\.hk)$/.test(host)) return false;
    if (/^\/maps\/place\/[^/]+/.test(path)) return true;
    const isPin = /^\/maps(?:\/search)?\/?$/.test(path) ||
      (host.startsWith('maps.') && path === '/');
    return isPin && !!parseCoords(u.searchParams.get('query') || u.searchParams.get('q'));
  } catch {
    return false;
  }
}

// 座標一律是「緯度,經度」，接受全形或半形逗號。
function parseCoords(text) {
  const match = String(text || '').trim().match(
    /^([+-]?\d+(?:\.\d+)?)\s*[,，]\s*([+-]?\d+(?:\.\d+)?)$/
  );
  if (!match) return '';
  const lat = Number(match[1]), lng = Number(match[2]);
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return '';
  return lat + ',' + lng;
}

// 只讀地標。網址裡 @ 後面可能只是螢幕中心，不能拿來導航。
function coordsFromLink(value) {
  if (!validLink(value)) return '';
  const u = new URL(value);
  if (u.hostname === 'maps.app.goo.gl' || u.hostname === 'goo.gl') return '';
  if (u.pathname.startsWith('/maps/place/')) {
    const pins = [...u.pathname.matchAll(/!3d(-?[\d.]+)!4d(-?[\d.]+)(?=!|\/|$)/g)];
    if (pins.length === 1) return parseCoords(pins[0][1] + ',' + pins[0][2]);
    if (pins.length > 1) return '';
    try {
      return parseCoords(decodeURIComponent(u.pathname.split('/')[3]));
    } catch {
      return '';
    }
  }
  return parseCoords(u.searchParams.get('query') || u.searchParams.get('q'));
}

// point 供地圖按鈕開啟原連結。query 供兩種路線使用，絕不拼接名稱或地址。
function point(s) {
  return validLink(s.url) ? s.url : '';
}
function query(s) {
  return point(s) ? coordsFromLink(s.url) || parseCoords(s.coords) : '';
}
function go(s) {
  const dest = query(s);
  return dest ? maps('dir', {destination:dest, travelmode:'walking'}) : '';
}
function mapProblem(s) {
  if (!s.url) return '請貼上 Google 地圖的地點分享連結。';
  if (!point(s)) return '不支援這個網址。請從 Google 地圖分享單一地點，或貼含座標的地點網址。';
  if (!query(s)) return '請補上有效的緯度、經度，或換成含地標座標的完整連結。';
  return '';
}
function link(url,label,key,style='soft',desc=label){
 return '<a class="link '+style+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(desc)+'">'+icon(key)+esc(label)+'</a>';
}


// 一般卡片和純閱讀版使用同一組按鈕。舊資料缺定位時只給提示。
function mapLinks(s) {
  if (!point(s)) return '<span class="mapMissing">待補地圖連結</span>';
  const view = link(point(s), 'Google 地圖', 'pin', 'soft', '在 Google 地圖查看 ' + s.name);
  const route = go(s);
  return view + (route
    ? link(route, '怎麼去', 'go', 'primary', '從目前位置前往 ' + s.name)
    : '<span class="mapMissing">待補座標</span>');
}

function readable(t) {
  return '<h1>' + esc(t.title) + '</h1><p>' + (t.date ? esc(t.date) + ' 起 · ' : '') +
    t.days.length + ' 天 · ' + qty(t) + ' 個地點</p>' +
    '<p class="hint">目前為閱讀版。若要編輯，請在支援 JavaScript 的瀏覽器開啟完整檔案。</p>' +
    t.days.map((d,i) => '<section><h2>第 ' + (i+1) + ' 天　' + esc(d.title) + '</h2>' +
      d.stops.map(s => '<article><h3>' + esc(s.time) + '　' + esc(s.name) + '</h3>' +
        '<p class="address">' + esc(s.addr) + '</p><p class="note">' + esc(s.note) + '</p>' +
        '<div class="row wrap">' + mapLinks(s) + '</div></article>').join('') +
    '</section>').join('');
}

// 打包時，讓 build.cjs 也能使用同一套驗證。
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { readable, esc, mapProblem };
}