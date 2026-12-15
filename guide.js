'use strict';
// Lời đọc được tạo sẵn bằng tiếng Việt. Không cần quyền micro hay dịch vụ đọc trực tuyến.
const earSVG='<svg class="ico" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 16v-2a11 11 0 0 1 22 0v3"/><rect x="2" y="13" width="7" height="11" rx="3" fill="#7ae5d8"/><rect x="19" y="13" width="7" height="11" rx="3" fill="#7ae5d8"/><path d="M13 13v6l5-3Z" fill="currentColor" stroke-width="1"/></svg>';
const handSVG='<svg class="ico" viewBox="0 0 40 44" aria-hidden="true" fill="none" stroke="#553680" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m8 8-3-3m10 0V1m7 8 4-4" stroke="#8a4cb1"/><path d="M12 25V12a3.7 3.7 0 1 1 7 0v7q5-3 7 1 5-2 6 3 6-1 5 6c0 9-6 12-14 12-6 0-10-3-13-7L3 25q-3-6 3-6l6 6Z" fill="#ffe391"/><path d="M18 17v6m8-4v5m6-1v3"/><path d="M16 34q8 5 15-1" stroke="#efaa4b"/></svg>';
const earButton=(key='now',title='Nghe')=>`<button type="button" class="kid-hear" data-read="${key}" aria-label="${title}" title="${title}" aria-pressed="false">${earSVG}<span>${title}</span></button>`;
const handButton=()=>`<button type="button" data-point class="kid-show" title="Mây chỉ chỗ cần chạm">${handSVG}<span>Chỉ em</span></button>`;
const speechKit=(()=>{
 let current=null, by=null, turn=0, readKey='', target=null, hint=null, fly=0, pointTo=null;
 const marker=document.createElement('div');
 marker.id='kid-finger';marker.setAttribute('aria-hidden','true');marker.innerHTML=handSVG;marker.hidden=true;document.body.append(marker);
 function hush(){
   turn++;
   if(current){current.pause();current.onended=current.onerror=null;current=null}
   if(by){by.setAttribute('aria-pressed','false');by.querySelector('span').textContent=by.getAttribute('aria-label');by=null}
   document.documentElement.classList.remove('speaking');
 }
 function speak(name,button){
   const again=button&&button===by&&current;
   hush();if(again||!name)return;
   const my=turn;
   const url=typeof classAudio!=='undefined'?classAudio[name]:'voice/'+name+'.mp3';
   if(!url){notice('Mình chưa nghe được. Đọc dòng chữ cạnh hình nhé!');return}
   const audio=new Audio(url);current=audio;
   if(button){
     by=button;button.setAttribute('aria-pressed','true');
     button.querySelector('span').textContent='Dừng';
   }
   document.documentElement.classList.add('speaking');
   const end=()=>{if(my===turn)hush()};
   const failed=()=>{if(my!==turn)return;hush();notice('Chưa phát được tiếng. Em chạm Nghe để thử lại nhé!')};
   audio.onended=end;audio.onerror=failed;
   audio.play().catch(failed);
 }
 function hide(){
   cancelAnimationFrame(fly);marker.hidden=true;
   if(pointTo)pointTo.classList.remove('kid-ring');
   pointTo=null;
 }
 function resolveTarget(){
   return typeof target==='function'?target():typeof target==='string'?document.querySelector(target):target;
 }
 function locate(){
   if(!pointTo?.isConnected||pointTo.disabled||!pointTo.getClientRects().length){hide();return}
   const r=pointTo.getBoundingClientRect();
   const wire=pointTo.querySelector('.st-bar')?.getBoundingClientRect();
   const central=pointTo.matches('.la-led,.lb-spirit,.lb-animal');
   const toggle=pointTo.hasAttribute('data-switch');
   marker.classList.toggle('small-hand',toggle||pointTo.matches('.lb-block,.dr-block,.lb-toggle,.la-shake'));
   const x=Math.max(17,Math.min(innerWidth-19,wire?wire.left+wire.width*.68:toggle?r.left+r.width*.69:central?r.left+r.width*.62:r.right-Math.min(14,r.width*.12)));
   const y=wire?wire.top+wire.height*.5:toggle?r.top+12:central?r.top+r.height*.61:r.bottom-7;
   marker.style.left=x+'px';marker.style.top=y+'px';
   marker.classList.toggle('reverse',x>innerWidth-55);
   marker.classList.toggle('upside',y>innerHeight-56);
   fly=requestAnimationFrame(locate);
 }
 function point(manual=true){
   hide();
   hint?.();
   const x=resolveTarget();
   if(!x||x.disabled||!x.getClientRects().length)return;
   const r=x.getBoundingClientRect();
   if(manual&&(r.bottom>innerHeight-55||r.top<24))x.scrollIntoView({behavior:'instant',block:'center',inline:'nearest'});
   pointTo=x;x.classList.add('kid-ring');marker.hidden=false;locate();
 }
 function guide(id,selector,assist=null,auto=false){
   hide();readKey=id;target=selector;hint=assist;
   const label=document.querySelector('#play .kid-words');
   const cue=cues[id];
   if(label&&cue){
     label.innerHTML=`<strong>${cue[0]}</strong><span>${cue[1]}</span>`;
     label.dataset.cue=id;
   }
   const btn=document.querySelector('#play [data-point]');
   if(btn)btn.disabled=!selector;
   if(auto&&selector)requestAnimationFrame(()=>{if(readKey===id&&target===selector&&!document.querySelector('dialog[open]'))point(false)});
 }
 function end(){
   hide();hush();readKey='';target=null;hint=null;
 }
 // Proximity to the action matters. Stop narration as soon as the child starts playing.
 document.addEventListener('click',e=>{
   const b=e.target.closest('button');
   if(!b)return;
   if(b.hasAttribute('data-read')){
     const key=b.dataset.read==='now'?readKey:b.dataset.read;
     speak(key,b);return;
   }
   hush();
   if(b.hasAttribute('data-point')){point();return}
   hide();
 },true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'||e.code==='Space'&&!e.target.closest?.('button')){hide();hush()}},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
 document.addEventListener('close',hush,true);
 return {speak,guide,end,hush,point,hide,playing:()=>!!current};
})();
function lessonBar(){
 return `<div class="kid-guide"><img class="kid-may" src="${heroPath()}" alt=""><div class="kid-words" role="status" aria-live="polite"></div></div>`;
}
function changeReading(key){
 const btn=document.querySelector('#play .kid-hear');
 if(btn){btn.dataset.read=key;btn.setAttribute('aria-label','Nghe');if(btn.getAttribute('aria-pressed')==='false')btn.querySelector('span').textContent='Nghe'}
}
// The drawing lets a child point to what they see, with no dependency on an emoji font.
function littlePicture(kind){
 const fill=(x,y,w,h,r,c,s='#234b68',sw=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}" stroke="${s}" stroke-width="${sw}"/>`;
 const c=(x,y,r,f,s='none',sw=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`;
 const line=(d,f='none',s='#234b68',w=3)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
 const arrow=line('M155 67h35m-12-10 12 10-12 10','none','#21689a',5);
 const eyes=(x,y)=>c(x-10,y,3,'#173856')+c(x+10,y,3,'#173856')+line(`M${x-4} ${y+5}q4 5 8 0`,'none','#173856',2.5);
 const star=(x,y,size=34)=>`<image x="${x}" y="${y}" width="${size}" height="${size}" href="assets/sao.svg"/>`;
 const island=n=>`<image x="83" y="0" width="180" height="134" href="assets/dao-${n}.svg"/>`;
 const watch=fill(238,4,57,125,14,'#fb9956')+fill(223,24,87,84,22,'#d4fcff')+fill(229,30,75,71,17,'#193862')+line('M266 86l-21-21c-13-19 10-29 21-16 12-13 34-3 21 16z','#ff6a84','#ff869f',2)+line('M237 65h14l4-10 7 21 7-16 5 5h20','none','#fff8c9',2.5);
 const led=fill(36,25,85,85,16,'#1a3860')+line('M56 24C54 6 101 5 101 24','none','#495e91',6)+Array.from({length:64},(_,i)=>fill(42+(i%8)*9.5,31+Math.floor(i/8)*9.5,7.5,7.5,2,['01100110','11111111','11111111','11111111','01111110','00111100','00011000','00000000'][Math.floor(i/8)][i%8]==='1'?'#ff698e':'#496683','none',0)).join('');
 const bird=line('M34 83Q35 46 71 44Q108 47 108 70L136 72L119 85Q86 116 42 92L18 95Z','#ffcf43')+line('M66 70Q53 58 27 20Q73 17 91 57Q91 83 66 70Z','#f59b34')+line('M108 67L127 70L108 77Z','#fb7742')+c(96,60,4,'#183858')+line('M63 99l-3 11m23-10 2 10','none','#a04b30',4);
 const plane=line('M211 67L233 67L207 34L226 32L268 61L300 58Q329 57 325 71Q319 79 276 81L238 111L219 111L242 82L211 81L193 49L205 49Z','#f7fcff')+line('M211 67L205 49H193L211 81H230Z','#fb6659')+line('M298 59L300 68H322L317 60Z','#2e9ac2')+c(266,70,3.7,'#267397')+c(278,69,3.7,'#267397')+c(290,68,3.7,'#267397');
 const art={
  wear:led+arrow+watch,
  bird:bird+arrow+plane,
  score:star(12,37,54)+star(66,37,54)+line('M146 66H173M159 52V80','none','#235b7d',7)+star(201,37,54)+line('M276 57H301M276 76H301','none','#235b7d',6)+`<text x="318" y="84" font-size="45" font-weight="1000" fill="#164b72">?</text>`,
  both:[0,1].map((k)=>`<g transform="translate(${30+k*171},20)">${fill(0,0,106,66,9,'#c6ecf8')}${fill(7,7,92,52,6,k?'#28365b':'#57e6a5')}${line('M53 68V83M31 84H75','none','#25456a',7)}${k?line('M31 28q6 7 12 0M62 28q6 7 12 0M49 43h8','none','#a4c6d7',3):eyes(53,30)}</g>`).join(''),
  disc:c(80,65,52,'#9fe3f0','#214b78',4)+line('M80 65L56 20Q77 9 94 15L80 65ZM80 65L118 98Q104 116 86 115Z','#fffdec','none',0)+c(80,65,15,'#fff9cb','#1a4969',3)+arrow+fill(205,25,113,83,12,'#193962')+`<g fill="#7ef7cc" style="font:900 21px monospace"><text x="221" y="51">1 0 0 1</text><text x="221" y="75">0 1 1 0</text><text x="221" y="99">1 0 1 0</text></g>`,
  heart:led+arrow+line('M264 108L219 63C193 25 241 5 264 33C288 5 337 25 309 63Z','#f9527d','#ad315a',4)+eyes(264,58),
  loop:[0,1,2].map(k=>star(36+k*99,33,69)).join(''),
  buddy:bird+arrow+plane
 };
 return `<svg class="little-picture" viewBox="0 0 350 132" role="img" aria-label="${({wear:'Mặt đèn và đồng hồ đeo tay',bird:'Cánh chim và cánh máy bay',score:'Hai ngôi sao thêm một ngôi sao',both:'Một máy bật và một máy tắt',disc:'Đĩa CD và dữ liệu số',heart:'Đèn hình trái tim',loop:'Ba ngôi sao'})[kind]||'Hình minh họa'}" stroke-linejoin="round" stroke-linecap="round">${art[kind]||island(kind)}</svg>`;
}


// Nothing advances while a reader is still watching the result.
function finishLab(id,ticket){
 if(ticket!==playGeneration||$('#kid-finished'))return;
 const line=['','Dây rung thì em nghe tiếng đàn.','Cả 4 máy đã sáng!','Em đã thắp đủ 5 đèn!','Rô-bốt tới cờ rồi!','Gấu Đỏ chào đúng lúc rồi!','Em đã tìm đủ 5 bạn ma!','Cả 3 bạn đã chào em!','Cổng mở rồi. Mây về nhà được rồi!'][id];
 const key=id===8?'gateend':id===2?'powerok':'card'+id;
 if(id!==7)speechKit.hush();
 $('#lab').inert=true;
 const go=document.createElement('div');
 go.id='kid-finished';go.className='kid-finish';
 go.innerHTML=`<div><b>${line}</b><span>${[null,'', 'Cả 4 máy phải cùng bật. Thiếu 1 máy là chưa đủ.','Số cột và số hàng là tọa độ của ô đèn.','Máy có cảm biến để biết em vừa lắc. Mỗi lần lắc, máy đếm thêm 1 bước.','Máy làm lệnh ở trên trước.','AR thêm hình ảo vào cảnh thật. Căn phòng vẫn còn khi các bạn ma biến mất.','Trong VR, máy tạo ra cả sở thú. Em chạm vào bạn nào, bạn ấy chào em.','Nhờ lệnh lặp, Mây bật đủ 4 máy rồi lấy 3 điểm.'][id]}</span></div><button class="primary" data-act="keep">${id===8?'Nhận sao':'Tiếp theo'} ${icon('next')}</button>`;
 $('#lab').after(go);
 go.querySelector('button').onclick=()=>{
   if(ticket!==playGeneration)return;
   if(id===8){add(state.lab,id);complete(id);return}
   if([2,3,4].includes(id)){memoryGame(id);return}
   markPlayed(id);
 };
 changeReading(key);
 speechKit.guide(key,'[data-act="keep"]');
 const follow=go.querySelector('button');follow.focus({preventScroll:true});
 if(go.getBoundingClientRect().bottom>innerHeight-16)go.scrollIntoView({block:'end',behavior:state.calm?'instant':'smooth'});
 if(id===7&&speechKit.playing())burst(follow);else apiCelebrate(follow);
}
function apiCelebrate(target){sfx('good');burst(target)}
function markPlayed(id){
 if(id===1)state.soundLesson=4;
 add(state.lab,id);save();
 quizStart(id,state.wins.includes(id));
}
function memoryGame(id){
 stopGame();activeLab=id;
 const count=id===2;
 const theme=count?'box':id===3?'wear':'bird';
 const title=count?'Hộp đựng sao':id===3?'Đồ đeo thông minh':'Chim dạy ta điều gì?';
 const art=count?`<div class="count-scene"><div class="count-box"><div class="count-stars">${seq(3,()=>star)}</div><div class="count-tag">Số sao <b>0</b></div></div><button class="primary put-star">${star} Thêm 1 sao</button></div>`:littlePicture(theme);
 const [first,detail]=count?cards[1].slice(1):cues[theme];
 screen(id,`<div class="memory-play">${art}<div class="memory-caption" aria-live="polite"><strong>${first}</strong><p>${detail}</p></div><button class="primary memory-go" ${count?'hidden':''}>Đố vui ${icon('next')}</button></div>`,'memory-screen',title);
 const go=$('.memory-go');go.onclick=()=>markPlayed(id);
 let n=0;
 if(count){
  changeReading('card2');const button=$('.put-star');
  button.onclick=()=>{
   if(n===3)return;
   const st=$$('.count-stars img')[n++];st.classList.add('saved');
   $('.count-tag b').textContent=n;
   tone([392,494,659][n-1],.36,.4);burst(st);
   const [a,b]=cues['box'+n];changeReading('box'+n);
   $('.memory-caption').innerHTML=`<strong>${n-1} + 1 = ${n} · ${a}</strong><p>${b}</p>`;
   if(n===3){
    button.hidden=true;go.hidden=false;
    $('.count-box').classList.add('full');go.focus({preventScroll:true});
   }
  };
 }else changeReading(theme);
}
function afterQuizChoice(qid,value,button){
 const key=value===questions[qid][3]?'why'+qid:'hint'+qid;
 changeReading(key);
}


// Let a child repeat the experiment without leaving the question.
let stopDemo;
function quietDemo(){
 if(stopDemo)stopDemo();
 stopDemo=null;
}
document.addEventListener('click',quietDemo,true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)quietDemo()});
function showQuizHint(box,qid,again){
 const pictures=['pluck','pitch','loud','disc','points','score','off','both','loop','wear','grid','place','bird','shake','walk','hello','room','numbers','zoo','touch'];
 const kind=pictures[qid];
 const pair=[['Gảy đàn','Chặn dây'],['Rung chậm','Rung nhanh'],['Gảy nhẹ','Gảy mạnh']][qid];
 const picture=pair?`<div class="try-string">
  <svg viewBox="0 0 256 52" aria-hidden="true"><rect x="0" y="0" width="256" height="52" rx="13" fill="#ae5326"/><circle cx="128" cy="26" r="20" fill="#452534" stroke="#fcc266" stroke-width="3"/><path d="M12 26H244" stroke="#ffe49d" stroke-width="2" stroke-dasharray="5 5"/><path class="sample-line" d="M12 26H244" stroke="#fffaba" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="12" cy="26" r="7" fill="#ffd275"/><circle cx="244" cy="26" r="7" fill="#ffd275"/></svg>
  <div>${pair.map((txt,j)=>`<button class="secondary" data-demo="${j}">${txt}</button>`).join('')}</div>
 </div>`:quizDrawing(kind);
 box.className='verdict hint';
 box.innerHTML=`<p>${again?'<b>Thử lại nhé!</b> ':''}${clues[qid]}</p>${picture}`;
 changeReading('hint'+qid);
 if(pair){
  const line=box.querySelector('.sample-line');
  box.querySelectorAll('[data-demo]').forEach((b,i)=>b.onclick=()=>{
   if(qid===0&&i===1){line.setAttribute('d','M12 26H244');return}
   const fast=qid===1&&i,strong=qid===2&&i;
   const stop=playNote(renderNote(qid===1?(fast?440:220):330,qid===2?(strong?.16:.028):.09,1.8));
   const start=performance.now();let frame=0;
   b.classList.add('struck');
   const reset=()=>{cancelAnimationFrame(frame);stop?.();if(line.isConnected){line.setAttribute('d','M12 26H244');b.classList.remove('struck')}};
   stopDemo=reset;
   function draw(t){
    const ms=t-start;
    if(ms>=1800||!line.isConnected){reset();stopDemo=null;return}
    const h=(qid===2?(strong?43:11):32)*(1-ms/2900)*Math.sin(2*Math.PI*(fast?4:2)*ms/1000);
    line.setAttribute('d',`M12 26Q128 ${26+h} 244 26`);
    frame=requestAnimationFrame(draw);
   }
   if(!state.calm)frame=requestAnimationFrame(draw);
   else {line.setAttribute('d',`M12 26Q128 ${strong?68:41} 244 26`);const id=setTimeout(reset,1800);stopDemo=()=>{clearTimeout(id);reset()}}
   if(!state.sound)notice('Chạm hình loa để bật tiếng đàn nhé!');
  });
 }
 if(box.getBoundingClientRect().bottom>innerHeight-8)box.scrollIntoView({block:'nearest',behavior:state.calm?'instant':'smooth'});
}
function quizDrawing(kind){
 const pic=(svg,label)=>`<svg class="little-picture" viewBox="0 0 350 132" role="img" aria-label="${label}" stroke-linejoin="round" stroke-linecap="round">${svg}</svg>`;
 const type=(x,y,txt,size=33,ink='#143b5f')=>`<text x="${x}" y="${y}" fill="${ink}" text-anchor="middle" font-size="${size}" font-weight="1000">${txt}</text>`;
 const rect=(x,y,w,h,fill,r=11)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#284264" stroke-width="4"/>`;
 if(kind==='points')return pic(rect(60,28,230,92,'#e99547')+rect(47,13,256,33,'#ffca6a')+rect(89,52,172,54,'#fff4d3')+type(175,91,'Điểm  2',35),'Hộp ghi Điểm, đang có 2 điểm');
 if(kind==='off')return pic(rect(98,5,154,96,'#acc6de')+rect(108,14,134,76,'#24385a')+'<path d="M175 102V120M139 122H211" stroke="#25486b" stroke-width="10"/><path d="M137 46q7 11 14 0M199 46q7 11 14 0M165 68h20" fill="none" stroke="#94adcc" stroke-width="5"/>','Màn hình tối, máy đang tắt');
 if(kind==='numbers')return pic([1,2,3].map((k,i)=>rect(15+i*113,18,93,93,['#b9ebff','#e8d8ff','#baf1cb'][i],30)+type(61+i*113,88,k,62)).join(''),'Các số 1, 2, 3');
 if(kind==='walk')return littlePicture('score');
 if(kind==='grid'||kind==='place'){
  const grid=Array.from({length:64},(_,i)=>{
   const x=i%8,y=Math.floor(i/8),hi=kind==='place'&&(x===2||y===3);
   return `<rect x="${122+x*14}" y="${18+y*14}" width="12" height="12" rx="2.5" fill="${hi?(x===2&&y===3?'#ff6a7e':'#ffc146'):'#345277'}"/>`;
  }).join('');
  return pic(grid+seq(8,j=>type(128+j*14,14,j,13)+type(113,29+j*14,j,13)),kind==='grid'?'Tám hàng đèn và tám cột đèn':'Cột 2 và hàng 3 gặp nhau ở ô màu hồng');
 }
 if(kind==='hello')return pic(rect(28,14,294,99,'#ebfbff',32)+type(175,78,'Xin chào!',43),'Lời chào khi gặp bạn');
 return littlePicture(({room:6,zoo:7,touch:7,shake:4})[kind]||kind);
}
