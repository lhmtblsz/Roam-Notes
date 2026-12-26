'use strict';
const $=id=>document.getElementById(id);
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i));

// 各類景點的 SVG 圖示。
const art={brick:'<rect width="80" height="80" fill="#fce7bd"/><circle cx="62" cy="18" r="11" fill="#ea9756"/><path fill="#4f7e59" d="M0 0H43Q47 8 32 10Q38 20 18 21Q20 34 0 32Z"/><path fill="#aa4933" d="M0 19L61 44V62L0 78Z"/><path stroke="#eea477" fill="none" stroke-width="1.5" d="M0 34L61 48M0 48L61 53M0 62L61 58M15 25V38M34 34V42M48 38V45M8 36V49M25 40V50M41 44V51M54 46V53M15 49V61M34 51V60M48 52V59M8 62V77M25 61V71M41 59V68M54 59V65"/><path stroke="#67392d" stroke-width="4" d="M-2 17L63 44"/><path fill="#2e5844" d="M0 80Q4 63 19 67Q20 59 30 68L7 80ZM59 65Q61 49 67 56Q72 43 80 48V70Z"/><path fill="#d7a06b" d="M0 80L64 61H80L36 80Z"/>',
harbor:'<rect width="80" height="80" fill="#fae3b9"/><circle cx="51" cy="29" r="16" fill="#f4a058"/><path fill="#628377" d="M0 33L13 28L41 45L67 36L80 32V80H0Z"/><path fill="#408686" d="M0 46H80V80H0Z"/><path fill="#fff5d7" d="M0 48H80V50H0ZM37 54H61V56H37ZM48 60H66V62H48ZM31 65H53V67H31ZM43 72H63V74H43ZM30 25L12 51H30ZM33 34L43 51H33Z"/><path fill="#18464a" d="M7 53H47L40 60H14ZM30 23H32V54H30Z"/><path fill="#d05236" d="M32 23L43 26L32 30Z"/><path fill="#2c5351" d="M80 65L43 80H80Z"/><path stroke="#ffeac2" fill="none" stroke-width="2" d="M57 48V44M65 48V41M73 48V43"/>',
banyan:'<rect width="80" height="80" fill="#f9dfaf"/><circle cx="29" cy="39" r="13" fill="#f3a258"/><path fill="#639787" d="M0 39L24 50L43 41L80 48V80H0Z"/><path fill="#3c7e80" d="M0 51H80V80H0Z"/><path stroke="#ffe7ae" stroke-width="2" d="M5 53H43M23 58H39M12 64H29"/><path fill="#d7ae78" d="M80 46L0 80H80Z"/><path fill="#554634" d="M71 74H46Q58 62 54 44Q53 34 23 18L32 16L55 30L49 0H61L64 24L80 4V18Q55 41 71 74Z"/><path fill="#2c6653" d="M0 0H80V37Q72 42 70 29Q59 32 58 22Q47 29 41 19Q13 28 17 18Q0 22 0 14Z"/><path stroke="#2c6653" fill="none" d="M19 17L17 41M15 16L14 34M39 18L36 35M48 18L45 44M44 16L40 38"/><path fill="#698e4d" d="M0 0H53Q48 13 36 7Q17 20 15 11Q6 17 0 12ZM80 65Q68 55 69 70Q59 64 52 80H80Z"/>',
train:'<path fill="#72a59b" d="M0 48 17 28 32 42 49 24 80 50v30H0Z"/><path fill="#345b59" d="M15 80 31 54h18l16 26"/><path fill="#f7e2b4" d="M20 80 33 54h3l-9 26m27 0-9-26h3l13 26"/><rect x="20" y="13" width="40" height="48" rx="10" fill="#fff6df"/><path fill="#db6341" d="M20 42h40v8H20Z"/><rect x="24" y="22" width="32" height="18" rx="4" fill="#20595e"/><path fill="#a8d5cc" d="M25 38v-9q0-6 5-6h11L28 38Z"/><path stroke="#fff6df" stroke-width="2" d="M40 22v18"/><circle cx="29" cy="54" r="3" fill="#f0ae49"/><circle cx="51" cy="54" r="3" fill="#f0ae49"/><rect x="34" y="16" width="12" height="3" rx="1.5" fill="#20595e"/>',
food:'<rect width="80" height="80" fill="#f6dfb6"/><path d="M0 56h80v24H0" fill="#c96f48"/><path d="m42 48 19-36m-12 36 21-31" stroke="#694632" stroke-width="3" stroke-linecap="round"/><ellipse cx="39" cy="43" rx="28" ry="9" fill="#fffbeb"/><ellipse cx="39" cy="43" rx="24" ry="6" fill="#de8941"/><circle cx="29" cy="41" r="8" fill="#fff0cd"/><circle cx="44" cy="39" r="9" fill="#fff6e1"/><path fill="#1f7169" d="M11 43q29 12 56 0-4 18-20 21v4H31v-4Q15 61 11 43"/><path d="M15 50q24 10 48 0M26 25q-5-3 0-7t0-8m10 15q-5-3 0-7t0-8" stroke="#fffae3" stroke-width="2.5" fill="none"/>',
fort:'<circle cx="57" cy="18" r="10" fill="#f5af68"/><path fill="#498773" d="M0 46q8-29 22-5l43-3Q78 16 80 37V80H0Z"/><path fill="#c6593b" d="M13 63V28h8v5h5v-5h7v5h6v-5h7v5h6v-5h8v35Z"/><path fill="#f5ce91" d="M12 35h49v3H12Zm0 12h49v2H12Z"/><path fill="#773a2c" d="M19 41h6v5h-6zm14 0h6v5h-6zm14 0h6v5h-6zM31 63v-6a6 6 0 0 1 12 0v6"/><path fill="#234f49" d="M0 56q6-7 18 6h37q12-15 25-12v30H0Z"/><path stroke="#4d6051" stroke-width="1.6" d="M29 29V10"/><path fill="#cb4e30" d="M29 10h14l-4 5 4 4H29Z"/>',
sea:'<rect width="80" height="80" fill="#ffe3b4"/><circle cx="50" cy="34" r="19" fill="#ee7148"/><path fill="#669c90" d="M0 30 20 42 28 38 55 53 80 36 80 80H0Z"/><path fill="#2e8384" d="M0 51h80v29H0Z"/><path stroke="#fef6d9" stroke-width="2" fill="none" d="M0 49Q46 35 80 46M6 46 30 14 62 42M16 44 30 14 45 42M25 44l5-30 3 27M38 56h24m-39 5h28m-8 5h12"/><path stroke="#fff" stroke-width="3" fill="none" d="M22 52Q22 24 30 14"/>',
park:'<circle cx="52" cy="23" r="13" fill="#fff1bf"/><path fill="#629780" d="M0 25 23 41 35 33 47 42 80 20V80H0Z"/><path fill="#23645c" d="M0 39 33 53 80 35v45H0Z"/><ellipse fill="#90d7bc" cx="37" cy="60" rx="33" ry="10"/><path stroke="#fff6df" fill="none" stroke-width="4" stroke-linecap="round" d="M24 48q9-6 1-13t0-13m12 23q9-7 1-14t0-17m12 34q9-6 1-12t0-10"/><path stroke="#eef8dc" stroke-width="2" d="M12 60h24m-4 5h21"/>',
place:'<path fill="#83b993" d="M0 40 16 32 38 45 66 34 80 41v39H0Z"/><path fill="#37887a" d="m0 54 22-10 44 20 14-4v20H0Z"/><path fill="#ffe6b0" d="m30 80 30-18-27-12 6-1 33 13-24 18Z"/><path fill="#cf593a" d="M40 56S21 38 21 26a19 19 0 0 1 38 0Q59 38 40 56"/><circle cx="40" cy="26" r="8" fill="#fff5dc"/>'
};
function artwork(s){
 const kind=s.kind||(/機場|車站|空港|捷運|駅|火車|station/i.test(s.name)?'train':/餐|食|飯店餐廳|茶屋|麵|咖啡|市場|cafe/i.test(s.name)?'food':/海|港|湖|橋|濱/.test(s.name)?'sea':/公園|溫泉|山林/.test(s.name)?'park':'place');
 return '<div class="art"><svg aria-hidden="true" viewBox="0 0 80 80"><rect width="80" height="80" fill="#c9e5dc"/>'+(art[kind]||art.place)+'</svg></div>';
}

// 讀取內嵌行程，並依路徑和行程 ID 取回這台裝置上的修改。
const initial=JSON.parse($('data').textContent);
const storeKey='roam-notes/v1/'+location.pathname+'/'+initial.id;
let trip=initial,active=0,temp,toastTimer,undo;
try{const saved=JSON.parse(localStorage.getItem(storeKey));if(saved?.days?.length)trip=saved;}catch{}
const day=()=>trip.days[active];
const pad=n=>String(n).padStart(2,'0');
function notify(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3000)}

// 儲存目前狀態。這裡沒有遠端資料庫或同步服務。
function save(msg){
 try{localStorage.setItem(storeKey,JSON.stringify(trip))}catch{$('notice').textContent='此環境無法自動儲存。請下載行程後再關閉。'}
 $('modal').close();render();if(msg)notify(msg);
}
function dateText(i){
 if(!trip.date)return '';
 const d=new Date(trip.date+'T12:00:00');d.setDate(d.getDate()+i);
 return (d.getMonth()+1)+'/'+d.getDate()+'（'+'日一二三四五六'[d.getDay()]+'）';
}

// 更新標題、日期分頁、打卡統計及景點卡片。
function render(){
 document.title=trip.title+'｜漫遊手帖';$('name').textContent=trip.title;$('name').classList.toggle('long',trip.title.length>7);
 $('meta').innerHTML=icon('date')+(trip.date?esc(trip.date.replaceAll('-','/'))+' 起 · ':'')+trip.days.length+' 天 · '+qty(trip)+' 個地點';
 $('tabs').innerHTML=trip.days.map((d,i)=>'<button class="tab" data-day="'+i+'" aria-pressed="'+(active===i)+'"><span>DAY '+pad(i+1)+'</span>'+esc(dateText(i)||d.title)+'</button>').join('');
 const selected=$('tabs').children[active];
 $('tabs').scrollLeft=Math.max(0,selected.offsetLeft-$('tabs').children[0].offsetLeft-25);
 $('dayName').textContent=day().title;
 let stops=day().stops,n=stops.filter(s=>s.done).length;
 $('count').textContent='已走訪 '+n+' / '+stops.length;
 $('count').style.setProperty('--pct',(100*n/(stops.length||1))+'%');
 $('route').hidden=stops.length<2;
 $('list').innerHTML=stops.map((s,i)=>{
 const note=s.note?'<p class="note">'+esc(s.note)+'</p>':'';
 return '<article class="stop '+(s.done?'done':'')+'"><div class="stamp"><time>'+esc(s.time)+'</time><button data-check="'+i+'" class="check" aria-label="'+esc((s.done?'取消走訪 ':'標記已走訪 ')+s.name)+'" title="標記已走訪" aria-pressed="'+!!s.done+'">'+icon('tick')+'</button></div>'+
 '<div class="card">'+artwork(s)+'<div class="info"><h3>'+esc(s.name)+'</h3><p class="address">'+esc(s.addr)+'</p>'+note+'</div>'+
 '<button class="edit square" data-edit="'+i+'" title="編輯地點" aria-label="編輯 '+esc(s.name)+'">'+icon('pen')+'</button>'+
 '<div class="links">'+link(point(s),'Google 地圖','pin','soft','在 Google 地圖查看 '+s.name)+link(go(s),'怎麼去','go','primary','從目前位置前往 '+s.name)+'</div></div></article>';
 }).join('');
}
$('tabs').onclick=e=>{const b=e.target.closest('[data-day]');if(b){active=+b.dataset.day;render();$('tabs').children[active].focus({preventScroll:true})}};
$('list').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-check')){const s=day().stops[b.dataset.check];s.done=!s.done;save();$('list').querySelectorAll('.check')[+b.dataset.check].focus({preventScroll:true});}
 if(b.hasAttribute('data-edit'))editStop(+b.dataset.edit);
};

// 共用彈出視窗與表單。
function modal(c,html){
 $('caption').textContent=c;$('form').innerHTML=html;
 if(!$('modal').open)$('modal').showModal();
 $('modal').scrollTop=0;
}
$('close').onclick=()=>$('modal').close();
function field(id,label,v='',type='text',max=100,required=true){
 return '<label>'+label+'<input id="'+id+'" type="'+type+'" maxlength="'+max+'" value="'+esc(v)+'" '+(required?'required':'')+'></label>';
}
function editor(c,body,commit,remove){
 modal(c,'<form id="editor">'+body+'<div class="buttons">'+(remove?'<button type="button" id="remove" class="btn danger left">刪除</button>':'')+'<button class="btn" type="button" id="cancel">取消</button><button class="btn primary">儲存</button></div></form>');
 $('cancel').onclick=()=>$('modal').close();
 $('editor').onsubmit=e=>{e.preventDefault();for(const input of e.target.querySelectorAll('input[required]'))if(!input.value.trim()){input.value='';input.reportValidity();return}commit()};
 if(remove)$('remove').onclick=()=>{if($('remove').dataset.ready)remove();else{$('remove').textContent='確定刪除';$('remove').dataset.ready='1'}};
}
const val=id=>$(id).value.trim();
$('settings').onclick=()=>editor('旅行設定',field('title','旅行名稱',trip.title,'text',44)+field('date','出發日期（選填）',trip.date,'date',12,false),()=>{
 trip.title=val('title');trip.date=val('date');save('已更新旅行設定');
});

// 新增或編輯一天，刪除前會二次確認。
function editDay(newDay){
 editor(newDay?'增加一天':'修改這一天',field('dayTitle','當日主題',newDay?'':day().title,'text',32)+(newDay||trip.days.length===1?'':'<p class="muted small">刪除這天時，當天的地點也會一併移除，後續日期會往前移。</p>'),()=>{
  if(newDay){trip.days.push({title:val('dayTitle'),stops:[]});active=trip.days.length-1}else day().title=val('dayTitle');
  save();
 },newDay||trip.days.length<2?null:()=>{trip.days.splice(active,1);active=Math.min(active,trip.days.length-1);save('已移除這一天')});
}
$('moreDays').onclick=()=>editDay(true);$('dayEdit').onclick=()=>editDay(false);

// 編輯景點與分享網址，儲存後依時間排序。
function editStop(i){
 const old=day().stops[i],s=old||{time:'12:00'};
 editor(old?'編輯地點':'新增地點',field('time','抵達時間',s.time,'time')+field('place','地點名稱',s.name,'text',128)+field('addr','完整地址或城市與區域',s.addr,'text',250)+
 '<label>旅行筆記（選填）<textarea id="note" rows="2" maxlength="600">'+esc(s.note)+'</textarea></label>'+
 '<label>Google 地圖分享連結（選填）<input id="url" type="url" placeholder="https://maps.app.goo.gl/…" value="'+esc(s.url)+'" maxlength="2048"><small>「Google 地圖」會開啟你貼的連結。步行路線優先使用長網址中的地標座標，讀不到座標時才用名稱和地址。換地點時記得更新或清空連結。</small></label>',()=>{
 const data={time:val('time'),name:val('place'),addr:val('addr'),note:val('note'),url:val('url')};
 if(data.url&&!validLink(data.url)){$('url').setCustomValidity('請貼上有效的 Google 地圖網址，或留空使用名稱和地址。');$('url').reportValidity();return}
 if(old){if(data.name===old.name){data.kind=old.kind;data.done=old.done}day().stops[i]=data}else day().stops.push(data);
 day().stops.sort((a,b)=>a.time.localeCompare(b.time));save('已按抵達時間排列');
 },old?()=>{day().stops.splice(i,1);save('已移除地點')}:null);
 $('url').oninput=()=>$('url').setCustomValidity('');
}
$('add').onclick=()=>editStop(-1);

// 手機瀏覽器每段最多三個中途站，連續兩段共用首尾銜接站。
function routes(stops){
 let parts=[];
 for(let start=0;start<stops.length-1;){
 let end=Math.min(start+4,stops.length-1),url;
 do{
 const args={origin:query(stops[start]),destination:query(stops[end]),travelmode:'walking'};
 if(end>start+1)args.waypoints=stops.slice(start+1,end).map(query).join('|');
 url=maps('dir',args);
 if(url.length<=2048||end===start+1)break;
 end--;
 }while(end>start);
 parts.push({start,end,url});start=end;
 }
 return parts;
}
$('route').onclick=()=>{
 const stops=day().stops;
 modal('整日路線','<p class="hint">按抵達時間從第一站出發。部分裝置或大眾運輸模式可能略過中途站，請比對站名，或用各站的「怎麼去」。</p><div class="routes">'+routes(stops).map(p=>
 link(p.url,'第 '+(p.start+1)+' 至 '+(p.end+1)+' 站 · Google 地圖','route')+'<p class="small muted" style="margin-top:8px">'+stops.slice(p.start,p.end+1).map(s=>esc(s.name)).join('  →  ')+'</p>').join('')+'</div>');
};
let wishes='',draft='';

// 建立提示詞。使用者自行複製到 ChatGPT，這裡沒有呼叫 AI API。
function promptFor(w){
 return '請用繁體中文幫我規劃一趟旅行。我的需求如下。\n'+(w||'【請填寫目的地、日期或天數、出發點、交通方式、預算和必去景點】')+
 '\n請先上網核對每站的正式名稱、分店、地址、預定日期的開放情況，以官方資訊為優先。同區排在一起，保留交通、用餐與休息時間。若無法確認，請在筆記標「待確認」，不要捏造店名、門牌、網址或班次。'+
 '\n我會把結果貼回「漫遊手帖」，請只輸出下列格式的純文字，使用半形 | 分隔，不能用 Markdown 表格、項目符號或其他段落。'+
 '\n首行寫 旅程|旅行名稱|出發日期（YYYY-MM-DD，未知請留空）。每天先寫一行 DAY|當日主題，接著每站各一行，格式為 HH:MM|地點正式名稱|含城市的完整地址或區域|停留時間與交通提醒。使用 24 小時制，欄位內不可再有 | 或換行。'+
 '\n格式範例（請換成我的目的地）\n旅程|淡水慢遊|\nDAY|淡水河岸\n10:30|捷運淡水站|新北市淡水區中正路1號|集合後步行到老街\n11:15|淡水老街|新北市淡水區中正路|預留 90 分鐘吃午餐';
}

// 檢查 AI 回傳的純文字格式與時間，整理為行程資料。
function parsePlan(raw){
 const rows=raw.trim().replace(/^\uFEFF/,'').split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&!x.startsWith('\x60\x60\x60'));
 const data={id:initial.id,title:'',date:'',days:[]};
 let d;
 for(const [i,row] of rows.entries()){
  const cols=row.split(/[|｜]/).map(x=>x.trim());
  const [key,a,b,c]=cols;
  if(i===0&&key==='旅程'&&a&&cols.length<=3){
   data.title=a;data.date=b||'';
   if(b&&(!/^\d{4}-\d\d-\d\d$/.test(b)||isNaN(Date.parse(b))||new Date(b).toISOString().slice(0,10)!==b))throw Error('出發日期請用 YYYY-MM-DD，或留空。');
  }else if(i>0&&/^DAY(\s*\d+)?$/i.test(key)&&a&&cols.length===2){
   d={title:a,stops:[]};data.days.push(d);
  }else if(d&&/^([01]?\d|2[0-3]):[0-5]\d$/.test(key)&&a&&b&&cols.length>=3&&cols.length<=4){
   d.stops.push({time:key.padStart(5,'0'),name:a,addr:b,note:c||''});
  }else throw Error('第 '+(i+1)+' 行格式有誤，請查看下方範例。');
 }
 if(!data.title||!data.days.length||data.days.some(x=>!x.stops.length))throw Error('請填寫旅行名稱，且每天至少要有一個地點。');
 data.days.forEach(x=>x.stops.sort((a,b)=>a.time.localeCompare(b.time)));
 return data;
}

// 複製提示詞、預覽新行程、匯入和還原。
function wizard(step=1){
 modal('用 AI 排行程','<div class="switch"><button id="first" aria-pressed="'+(step===1)+'">1　複製提示詞</button><button id="second" aria-pressed="'+(step===2)+'">2　貼上行程</button></div>'+
 (step===1?
 '<p class="hint">先寫下旅行需求，複製提示詞給 ChatGPT。拿到回覆後，回到這裡貼上行程。此頁不會自動傳送資料。</p>'+
 '<label>想去哪裡？<textarea rows="4" id="wish" placeholder="例如：京都 3 天 2 夜，從京都站出發，搭大眾運輸。想去清水寺、嵐山，喜歡咖啡店和攝影，每天不超過 5 站。">'+esc(wishes)+'</textarea><small>可填日期與住宿區域，請略過訂房代碼等私人資訊。</small></label>'+
 '<details id="details"><summary>查看完整提示詞</summary><textarea readonly id="prompt" aria-label="完整提示詞" rows="7"></textarea></details>'+
 '<div class="buttons"><button class="btn primary" id="copy">'+icon('copy')+'複製提示詞</button></div>':
 '<label>貼上 AI 回覆的完整行程<textarea id="paste" rows="7" placeholder="旅程|旅行名稱|出發日期&#10;DAY|當日主題&#10;10:00|地點|完整地址|備註">'+esc(draft)+'</textarea></label>'+
 '<div id="result" role="status"></div><details><summary>查看格式範例</summary><p class="small">旅程|北投半日遊|<br>DAY|北投散步<br>09:50|捷運新北投站|臺北市北投區大業路700號|集合<br>10:00|新北投車站|臺北市北投區七星街1號|看歷史車站</p></details>'+
 '<p class="muted small">套用後會取代目前行程。如需保留，請先下載。</p><div class="buttons"><button class="btn outline" id="backup">下載原行程</button><button class="btn primary" id="apply" disabled>套用新行程</button></div>')+
 (undo?'<button class="btn" id="undo">還原上一次匯入前的行程</button>':''));
 $('first').onclick=()=>wizard(1);$('second').onclick=()=>wizard(2);
 if(undo)$('undo').onclick=()=>{trip=undo;undo=null;active=0;save('已還原行程')};
 if(step===1){
  $('prompt').value=promptFor(wishes);
  $('wish').oninput=()=>{wishes=val('wish');$('prompt').value=promptFor(wishes);$('copy').textContent='複製提示詞'};
  $('copy').onclick=async()=>{
   try{await navigator.clipboard.writeText($('prompt').value);$('copy').textContent='已複製，請貼到 ChatGPT'}
   catch{$('details').open=true;$('prompt').focus();$('prompt').select();$('copy').textContent='請手動複製選取的文字'}
  };
 }else{
  $('backup').onclick=download;
  const preview=()=>{
   draft=$('paste').value;$('apply').disabled=true;temp=null;
   if(!draft.trim()){$('result').textContent='';return}
   try{
    temp=parsePlan(draft);
    $('result').innerHTML='<div class="hint"><strong>'+esc(temp.title)+' · '+temp.days.length+' 天 · '+qty(temp)+' 站</strong>'+temp.days.map((d,i)=>'<p>第 '+(i+1)+' 天　'+d.stops.map(s=>esc(s.name)).join('、')+'</p>').join('')+'</div>';
    $('apply').disabled=false;
   }catch(e){$('result').innerHTML='<p class="danger">'+esc(e.message)+'</p>'}
  };
  $('paste').oninput=preview;preview();
  $('apply').onclick=()=>{if(!temp)return;undo=trip;trip=temp;temp=null;draft='';active=0;save('已套用行程，請再核對地圖與開放時間')};
 }
}
$('ai').onclick=()=>wizard();

// 把當下行程另存成獨立 HTML。移除暫時輸入的內容，並重建閱讀版。
function download(){
 const copy=document.documentElement.cloneNode(true);
 const get=id=>copy.querySelector('#'+id);
 const data={...trip,id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9)};
 get('data').textContent=JSON.stringify(data).replace(/</g,'\\u003c');
 for(const id of ['tabs','list','name','meta','dayName','count','toast','form','caption'])get(id).replaceChildren();
 get('modal').removeAttribute('open');get('toast').hidden=true;
 get('notice').textContent='變更只會儲存在這個瀏覽器。換裝置或分享前，請先下載新版行程。';
 const paper=document.createElement('div');paper.id='paper';paper.className='shell';paper.innerHTML=readable(data);copy.querySelector('body').prepend(paper);
 const blob=new Blob(['<!doctype html>\n',copy.outerHTML],{type:'text/html;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);
 a.download=(trip.title.replace(/[\\/:*?"<>|]/g,'-').slice(0,45)||'我的旅行')+'-行程.html';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
$('download').onclick=download;
render();$('paper')?.remove();
