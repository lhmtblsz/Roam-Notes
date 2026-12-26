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

// 只接受指定的 Google 地圖網址。手動貼上的連結會優先用於地點按鈕。
function validLink(v){
 if(!v)return false;
 try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password&&
 ((u.hostname==='maps.app.goo.gl'&&u.pathname.length>1)||(u.hostname==='goo.gl'&&u.pathname.startsWith('/maps/'))||
 (/^(?:www\.|maps\.)?google\.(?:com|com\.tw|co\.jp|com\.hk)$/.test(u.hostname)&&(/^\/maps(?:\/|$)/.test(u.pathname)||(u.hostname.startsWith('maps.')&&u.pathname==='/'&&!!u.search))))}catch{return false}
}

// 長版地點連結中，!3d 和 !4d 後面是地標的緯度與經度。
// @ 後面只表示畫面中心。短網址或無法確認的格式仍用名稱和地址。
function query(s){
 if(validLink(s.url)){
  const path=new URL(s.url).pathname;
  const coords=path.startsWith('/maps/place/') && path.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)(?=!|\/|$)/);
  if(coords && Math.abs(+coords[1])<=90 && Math.abs(+coords[2])<=180){
   return coords[1]+','+coords[2];
  }
 }
 return s.name+' '+s.addr;
}
const point=s=>validLink(s.url)?s.url:maps('search',{query:query(s)});
const go=s=>maps('dir',{destination:query(s),travelmode:'walking'});
function link(url,label,key,style='soft',desc=label){
 return '<a class="link '+style+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+esc(desc)+'">'+icon(key)+esc(label)+'</a>';
}


// 預覽器無法執行 JavaScript 時，仍可閱讀完整行程與地圖連結。
function readable(t){
 return '<h1>'+esc(t.title)+'</h1><p>'+(t.date?esc(t.date)+' 起 · ':'')+t.days.length+' 天 · '+qty(t)+' 個地點</p><p class="hint">目前為閱讀版。若要編輯或用 AI 排行程，請在支援 JavaScript 的瀏覽器中開啟完整檔案。</p>'+
 t.days.map((d,i)=>'<section><h2>第 '+(i+1)+' 天　'+esc(d.title)+'</h2>'+d.stops.map(s=>'<article><h3>'+esc(s.time)+'　'+esc(s.name)+'</h3><p class="address">'+esc(s.addr)+'</p><p class="note">'+esc(s.note)+'</p><div class="row wrap">'+link(point(s),'Google 地圖','pin')+link(go(s),'怎麼去','go','primary')+'</div></article>').join('')+'</section>').join('');
}

// 只有 Node.js 打包時才會匯出這兩個函式。瀏覽器不需要額外套件。
if (typeof module !== "undefined" && module.exports) module.exports = { readable, esc };
