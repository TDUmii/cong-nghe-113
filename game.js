'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const map=$('#atlas'), play=$('#play'), panel=$('#panel');
const names=['','Âm thanh','Logic','Robot & LED','micro:bit','Sáng tạo','Săn ma AR','Sở thú VR','Cổng Rồng'];
const missions=['','Giúp cá voi con gọi mẹ','Đánh thức 4 máy','Thắp sáng trái tim','Đua bước chân','Sân khấu Gấu Đỏ','Biệt đội bắt ma','Chào bạn ở sở thú','Mở cổng cho Rồng Mây'];
const fromTo=[[],[0,1,2,3],[4,5,6,7,8],[9,10,11],[12,13,14],[15],[16,17],[18,19],[]];
const symbols={
 coat:'<path d="M7 3Q12 9 17 3l6 4-3 5-3-2v11H7V10l-3 2-3-5Z" fill="#69dca9"/>',
 lock:'<rect x="5" y="10" width="14" height="12" rx="3" fill="#ffd16f"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
 book:'<path d="M12 7C8 4 5 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-3-1-6-1-10 2Z" fill="#ffdb68"/><path d="M12 7v13M6 9l2 .7M6 13l2 .7m10-4.7-2 .7m2 3.3-2 .7"/>',
 sound:'<path d="M3 9h4l6-5v16l-6-5H3Z" fill="#4fd8f6"/><path d="M16.5 8.5q3 3.5 0 7M19.5 5q6 7 0 14"/>',
 mute:'<path d="M3 9h4l6-5v16l-6-5H3Z" fill="#a7ccdf"/><path d="m17 9 5 6m0-6-5 6"/>',
 gear:'<path d="m9.5 2-.7 2.6-1.9 1.2-2.7-.6L2 9l1.9 2v2L2 15l2.2 3.8 2.7-.6 1.9 1.2.7 2.6h5l.7-2.6 1.9-1.2 2.7.6L22 15l-1.9-2v-2L22 9l-2.2-3.8-2.7.6-1.9-1.2-.7-2.6Z" fill="#8dc6e3"/><circle cx="12" cy="12" r="3.6" fill="white"/>',
 map:'<path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3Z" fill="#a6e6ad"/><path d="M9 2v17m6-14v17"/>',
 play:'<path d="M6 4q0-2 2-1l13 8q1 1 0 2L8 21q-2 1-2-1Z" fill="currentColor"/>',
 next:'<path d="M3 12h17m-7-7 7 7-7 7" stroke-width="3"/>',
 close:'<path d="m5 5 14 14m0-14L5 19" stroke-width="3"/>',
 back:'<path d="M21 12H4m7-7-7 7 7 7"/>',
 replay:'<path d="M3 11a9 9 0 1 1 1 6M3 4v7h7"/>',
 check:'<path d="m4 12 5 5L20 6" stroke-width="3.5"/>',
 print:'<path d="M6 8V3h12v5M6 18H2V8h20v10h-4M6 14h12v8H6Z"/><path d="M17 11h1"/>',
};
const icon=key=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[key]}</svg>`;
const star='<img src="assets/sao.svg" alt="">';
const gearNames=['Mây nguyên bản','Tai nghe sóng nhạc','Kính lập trình','Nơ kẹo hồng','Băng đô tốc độ','Mũ họa sĩ','Mũ thám tử','Vòng hoa rừng','Vương miện sao'];
const heroPath=(id=state.gear)=>id?'assets/rong-'+id+'.svg':'assets/rong.svg';
const dragon=()=>`<img src="${heroPath()}" alt="Rồng Mây">`;
const arrow='<svg class="target" viewBox="0 0 54 39" aria-hidden="true"><path d="M4 9Q3 1 10 3L27 8L44 3Q52 1 50 9L32 33Q27 40 22 33Z" fill="#ffb218" stroke="#854028" stroke-width="3.5"/><path d="M8 7L27 12L46 7L30 25Q27 29 24 25Z" fill="#ffeb53"/><path d="M12 8L27 13L41 9" fill="none" stroke="#fffcc3" stroke-linecap="round" stroke-width="3"/></svg>';
const newState=()=>({wins:[],gear:0,lab:[],solved:[],first:{},ratings:{},stage:1,active:1,sound:true,music:false,large:false,calm:matchMedia('(prefers-reduced-motion: reduce)').matches});
const key='daorong-113:v1';
let state=newState(),durable=true,activeLab=0,cleanup=null,round=null,noticeTimeout,audio=null,musicTimer=null,playGeneration=0,mapScroll=0;
try{
 const record=JSON.parse(localStorage.getItem(key));
 if(record&&['wins','lab','solved'].every(k=>Array.isArray(record[k]))&&record.first&&record.ratings) Object.assign(state,record);
}catch{durable=false}
const add=(arr,n)=>{if(!arr.includes(n))arr.push(n)};
function save(){
 try{localStorage.setItem(key,JSON.stringify(state));durable=true}
 catch{if(durable)notice('Trình duyệt chỉ giữ tiến độ trong lượt chơi này.');durable=false}
}
function notice(text){
 const box=$('#notice');box.textContent=text;box.classList.add('open');clearTimeout(noticeTimeout);
 noticeTimeout=setTimeout(()=>box.classList.remove('open'),2600);
}
function prefs(){
 document.documentElement.classList.toggle('calm',state.calm);
 document.documentElement.classList.toggle('large',state.large);
}
function initAudio(){
 if(!state.sound)return;
 try{
  if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume().catch(()=>{});
 }catch{}
}
function tone(hz,duration=.16,gain=.2,delay=0,type='sine'){
 if(!state.sound||document.hidden)return;
 initAudio();if(!audio)return;
 const t=audio.currentTime+delay,osc=audio.createOscillator(),vol=audio.createGain();
 osc.type=type;osc.frequency.value=hz;
 vol.gain.setValueAtTime(.0001,t);vol.gain.exponentialRampToValueAtTime(Math.max(.001,Math.min(.17,gain*.21)),t+.014);
 vol.gain.exponentialRampToValueAtTime(.0001,t+duration);
 osc.connect(vol).connect(audio.destination);osc.start(t);osc.stop(t+duration+.02);
 osc.onended=()=>{vol.disconnect();osc.disconnect()};
}
// Store the waveform of the two successful plucks in memory, without accessing a microphone.
function renderNote(hz,level,duration){
 const samples=new Float32Array(Math.round(22050*duration));
 for(let j=0;j<samples.length;j++){
  const time=j/22050,phase=time*hz*Math.PI*2;
  const env=Math.min(1,time/.012)*Math.exp(-1.3*time/duration)*Math.min(1,(duration-time)/.125);
  samples[j]=level*env*(Math.sin(phase)+.22*Math.sin(2*phase)+.075*Math.sin(3*phase));
 }
 return samples;
}
function playNote(samples){
 if(!state.sound||document.hidden)return;
 initAudio();if(!audio)return;
 const ctx=audio,buffer=ctx.createBuffer(1,samples.length,22050),src=ctx.createBufferSource(),vol=ctx.createGain();
 buffer.copyToChannel(samples,0);src.buffer=buffer;
 src.connect(vol).connect(ctx.destination);src.start();
 src.onended=()=>{vol.disconnect();src.disconnect()};
 return ()=>{
  if(ctx.state==='closed')return;
  vol.gain.setTargetAtTime(.00001,ctx.currentTime,.005);
  src.stop(ctx.currentTime+.035);
 };
}
function sfx(id){
 const notes={tap:[590],good:[523,659,784],bad:[330,260],win:[523,659,784,1047,1318]};
 (notes[id]||notes.tap).forEach((v,i)=>tone(v,id==='tap'?.12:.32,.35,i*(id==='win'?.108:.075),id==='bad'?'triangle':'sine'));
}
let melodyIndex=0;
function music(){
 clearInterval(musicTimer);
 if(!state.music||!state.sound)return;
 const tune=[392,0,494,587,659,0,587,0,440,0,523,659,784,0,659,587,494,0,587,740,784,0,880,0,784,659,587,0,494,440,392,0];
 musicTimer=setInterval(()=>{
   if(document.hidden||!audio||activeLab===1||activeLab===4)return;
   let i=melodyIndex++%tune.length;if(tune[i])tone(tune[i],.39,.125);
   if(i%4===0)tone([196,165,175,220,165,196,220,196][i/4],.55,.09,0,'triangle');
 },300);
}
function burst(el,big=false){
 if(state.calm||!el)return;
 const r=el.getBoundingClientRect(),x=r.x+r.width*.5,y=r.y+r.height*.5;
 for(let i=0;i<(big?58:16);i++){
  const dot=document.createElement('i'),angle=Math.random()*Math.PI*2,dist=(big?200:50)*(1+Math.random());
  const dx=Math.cos(angle)*dist,dy=Math.sin(angle)*dist*.65;
  dot.style.cssText=`position:fixed;left:${x}px;top:${y}px;background:${['#ffca22','#ff5968','#38e7b4','#56befa','#b284fd','#fff5ad'][i%6]};width:${6+i%6}px;height:${8+i%8}px;border-radius:${i%3?'3px':'50%'}`;
  $('#fx').append(dot);
  const anim=dot.animate([{opacity:1,transform:'scale(.5)'},{opacity:1,transform:`translate(${dx*.8}px,${dy-40}px) rotate(170deg)`,offset:.56},{opacity:0,transform:`translate(${dx}px,${dy+80}px) rotate(340deg)`}],{duration:(big?900:460)+Math.random()*320,easing:'ease-out'});
  anim.onfinish=()=>dot.remove();
 }
}
function tools(withStars=false){
 return `${withStars?`<button class="tool star-tool" data-act="stats" aria-label="Hành trình của em, ${state.wins.length} trên 8 sao">${star}${state.wins.length}<small>/ 8</small></button>`:''}
 <button class="tool book-tool" data-act="book" aria-label="Sổ tay" title="Sổ tay">${icon('book')}<span>Sổ tay</span></button>
 <button class="tool round" data-act="sound" aria-label="${state.sound?'Tắt':'Bật'} âm thanh" title="${state.sound?'Tắt':'Bật'} âm thanh">${icon(state.sound?'sound':'mute')}</button>
 <button class="tool round" data-act="prefs" aria-label="Cài đặt" title="Cài đặt">${icon('gear')}</button>`
}
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const compact=matchMedia('(max-aspect-ratio:1/1),(max-width:740px)');
const route=[[12.9,41],[34.4,29.8],[55.4,41.2],[77.4,30.1],[87.1,60.8],[67.6,74.1],[48.3,62.6],[27.3,69.4]];
const mobileRoute=[[25,23.1],[74.2,20],[75.2,39.7],[24.7,42.8],[24.9,61.5],[75.1,58.8],[74.9,78.1],[24.8,80.6]];
function place(){
 const positions=compact.matches?mobileRoute:route;
 let path='';
 $$('.isle').forEach((e,i)=>{
  const [x,y]=positions[i];e.style.left=x+'%';e.style.top=y+'%';
  if(i===0){path=`M${x*10} ${y*10}`;return}
  const [px,py]=positions[i-1];const midX=(px+x)*5;
  if(compact.matches){
   if(i%2)path+=`Q${midX} ${(y+py)*5+(i===1||i===5?-65:55)} ${x*10} ${y*10}`
   else path+=`Q${midX+(i===4?-165:165)} ${(y+py)*5} ${x*10} ${y*10}`
  }else if(i===4){
   path+=`C940 260 980 485 ${x*10} ${y*10}`
  }else path+=`C${midX} ${py*10} ${midX} ${y*10} ${x*10} ${y*10}`;
 });
 $$('.route path').forEach(p=>p.setAttribute('d',path));
}
compact.addEventListener('change',place);
const nextId=()=>state.wins.length===8?0:!state.wins.includes(state.active)?state.active:missions.findIndex((x,i)=>i>0&&!state.wins.includes(i));
function paintMap(){
 $('#hud').innerHTML=tools(true);
 const next=nextId();
 $('#isles').innerHTML=seq(8,j=>{
  const i=j+1,done=state.wins.includes(i);
  return `<button data-isle="${i}" class="isle ${done?'won':i===next?'next':''}" aria-label="Đảo ${i}, ${names[i]}${done?', đã nhận sao':''}"><img class="isle-art" src="assets/dao-${i}.svg" alt="">${i===next?arrow:''}<span class="sign"><b>${done?star:i}</b>${names[i]}</span></button>`
 });
 const resume=state.lab.length||state.wins.length||state.active!==1||state.stage>1;
 $('#guide').innerHTML=`<button class="guide-rong" data-act="closet" aria-label="Tủ đồ của Mây" title="Tủ đồ của Mây">${dragon()}<span>${icon('coat')}</span></button><div class="speech"><div><strong>${next?(resume?'Bay tiếp cùng Mây!':'Chào bạn, mình là Mây!'):'Đủ 8 sao rồi!'}</strong>${next?(resume?`Đảo ${next} · ${names[next]}`:'Cùng mình tìm 8 ngôi sao nhé!'):'Xem lại hành trình nào.'}</div><button class="primary" data-act="begin">${next?(resume?'Chơi tiếp':'Bắt đầu'):'Thành tích'} ${icon(next?'play':'next')}</button></div>`;
 place();
}
function stopGame(){
 playGeneration++;if(typeof cleanup==='function')cleanup();cleanup=null;activeLab=0;round=null;
}
function home(){
 stopGame();if(panel.open)panel.close();play.hidden=true;play.innerHTML='';map.hidden=false;
 paintMap();window.scrollTo(0,mapScroll);
}
function openGame(id,replay=false){
 if(!map.hidden)mapScroll=window.scrollY;
 if(panel.open)panel.close();
 if(!replay&&id<8&&(id!==1||state.soundLesson===3)&&state.lab.includes(id)&&!state.wins.includes(id)){quizStart(id,false);return}
 stopGame();activeLab=id;const ticket=playGeneration;
 if(!state.wins.includes(id))state.active=id;save();
 screen(id,`<div class="game-body" id="lab"></div>`,'lab-screen');
 cleanup=window.labs[id]($('#lab'),{
  sfx,tone,burst,renderNote,playNote,audible:()=>state.sound,hero:heroPath(),startStage:replay||state.wins.includes(8)?1:state.stage,
  stage:n=>{if(ticket===playGeneration){state.stage=n;save()}},
  win:()=>{
   if(ticket!==playGeneration)return;
   if(id===1)state.soundLesson=3;add(state.lab,id);save();sfx('good');
   if(id===8){complete(id);return}
   quizStart(id,state.wins.includes(id));
  }
 });
}
function screen(id,body,mode,title=missions[id]){
 map.hidden=true;play.hidden=false;play.className=mode;play.dataset.id=id;
 play.innerHTML=`<div class="play-nav"><button class="sky-btn" data-act="home">${icon('map')} Bản đồ</button><div class="play-tools">${tools()}</div></div>
 <div class="play-inner"><div class="board"><header class="game-head"><div class="island-thumb"><img src="assets/dao-${id||1}.svg" alt=""></div><div><div class="overline">${id?'ĐẢO '+id+' / 8 · '+names[id]:'CÔNG NGHỆ 113'}</div><h2 tabindex="-1" id="game-title">${title}</h2></div>
 ${mode==='lab-screen'?`<button class="repeat" data-act="restart" title="Chơi lại từ đầu" aria-label="Chơi lại từ đầu">${icon('replay')}</button>`:''}
 </header>${body}</div></div>`;
 window.scrollTo(0,0);$('#game-title').focus({preventScroll:true});
}
$('.sea-glitter').innerHTML=seq(48,i=>`<i style="left:${(i*37.6)%100}%;top:${18+(i*133.9)%81}%;animation-delay:-${(i*1.23)%3.2}s"></i>`);
prefs();paintMap();music();
document.addEventListener('pointerdown',initAudio,{once:true});

function balloon(num){
 const palette=num===0?['#c84037','#ff7057','#ffb267','#fff5b1']:['#5933a5','#9e6bfa','#cc9aff','#dcfbff'];
 const [edge,base,high,stripe]=palette;
 return `<svg viewBox="0 0 180 158" class="balloon" aria-hidden="true" stroke-linejoin="round">
 <path d="M51 97L72 144M129 97L108 144M72 105L81 144M108 105L99 144" fill="none" stroke="#884829" stroke-width="3"/>
 <path d="M62 119C48 107 19 90 21 56C23 19 55 4 90 4C125 4 157 19 159 56C161 90 132 107 118 119Z" fill="${base}" stroke="#233f62" stroke-width="4"/>
 <path d="M69 118Q-1 43 75 7Q38 47 82 118ZM111 118Q181 43 105 7Q142 47 98 118Z" fill="${stripe}"/>
 <path d="M89 7C70 31 68 64 86 110Q58 52 89 7" fill="${high}"/>
 <path d="M24 57Q44 78 62 73Q89 92 118 73Q138 77 156 57C152 87 127 105 116 117H64C53 106 27 86 24 57" fill="${edge}" opacity=".27"/>
 <path d="M25 61Q43 83 61 70Q90 94 119 70Q139 82 155 61" stroke="${stripe}" fill="none" stroke-width="3"/>
 <ellipse cx="50" cy="29" rx="13" ry="6" fill="white" opacity=".8" transform="rotate(-34 50 29)"/>
 <rect x="62" y="114" width="56" height="12" rx="5" fill="${high}" stroke="#203b64" stroke-width="3"/>
 <rect x="65" y="137" width="50" height="19" rx="5" fill="#ef9a41" stroke="#6d422f" stroke-width="3"/>
 <path d="M71 142H108" stroke="#ffe7a5" stroke-width="3"/>
 </svg>`;
}
function quizStart(id,replay=false,reviewIds=null){
 if(!map.hidden)mapScroll=window.scrollY;
 if(panel.open)panel.close();
 stopGame();activeLab=id;
 let ids=reviewIds||fromTo[id];
 if(!replay&&!reviewIds){
  const pending=ids.filter(q=>!state.solved.includes(q));
  if(!pending.length){complete(id);return}
  ids=pending;
 }
 round={id,ids,practice:!!reviewIds,replay,idx:0,locked:false,right:0,wrong:false};
 ask();
}
const clues=[
 'Nhớ lại lúc em chặn dây đàn. Khi tiếng tắt, dây còn rung không?',
 'Tiếng bổng là tiếng cao. Hãy nhớ lại dây nào rung nhiều lần hơn trong một giây.',
 'Khi em gảy mạnh hơn, dây bật ra xa hơn. Độ lệch lớn nhất gọi là biên độ.',
 'Đĩa than có rãnh. Đĩa CD lưu âm thanh theo cách máy tính đọc được.',
 'Hãy hình dung một chiếc hộp có tên “điểm”. Em có thể đổi con số trong hộp.',
 'Hãy giơ hai ngón tay rồi giơ thêm một ngón.',
 'Câu “máy đang bật” có đúng với chiếc máy đang tắt không?',
 'Đảo chỉ có điện khi tất cả các máy đều bật cùng lúc.',
 'Đếm từng lượt bằng ngón tay. Bắt đầu từ 0, mỗi lượt tiến một bước.',
 'Em có thể đeo thiết bị nào trên cổ tay khi chạy?',
 'Bảng đèn trên đảo có các cột từ 0 đến 7. Hãy đếm cả cột số 0.',
 'Khi vẽ trái tim, em tìm cột trước, rồi tìm hàng.',
 'Nhà sáng chế quan sát cánh chim để nghĩ cách làm máy bay. Đó là phỏng sinh học.',
 'Cảm biến chuyển động giúp bo mạch biết nó đang chuyển động.',
 'Nhớ lại con số ở bước thứ hai rồi xem nó thay đổi thế nào ở bước thứ ba.',
 'Hãy tưởng tượng mình vừa bước lên sân khấu gặp khán giả.',
 'Căn phòng vẫn là phòng thật, chỉ chú mèo được thêm vào.',
 'Em thử đếm từ 1 đến 3. Số nào xuất hiện khi em đếm?',
 'Mọi thứ trong sở thú đều được mô phỏng, kể cả khung cảnh xung quanh.',
 'Ở sở thú, con vật cất tiếng ngay khi em thực hiện thao tác nào?'
];
function ask(){
 const {ids,idx,id,practice}=round;const qid=ids[idx],q=questions[qid];
 const full=practice?ids:fromTo[id],pos=full.indexOf(qid);
 round.locked=false;round.wrong=false;
 const progress=full.map((qid,i)=>`<i class="${i<pos?'collected':i===pos?'now':''}"></i>`).join('');
 screen(id,`<div class="bubble-quiz">
  <div class="flight"><div class="flight-meter"><span>${pos+1} / ${full.length}</span><div>${progress}</div></div>
  <h3>${q[0]}</h3><div class="choices">
  ${q[1].map((txt,i)=>`<button data-answer="${i}" class="choice"><span class="float-wrap">${balloon(i)}<span class="answer"><i>${i+1}</i>${txt}</span></span></button>`).join('')}
  <img class="flyer" src="${heroPath()}" alt="">
  </div></div>
  <div class="verdict" role="status"><p>Chọn khinh khí cầu mang câu trả lời của em.</p><button class="secondary" data-act="clue">Mây gợi ý</button></div>
 </div>`,'quiz-screen',practice?'Bay thử cùng Mây':'Bay qua mây');
}
function answer(value,btn){
 if(!round||round.locked||btn.disabled)return;
 const qid=round.ids[round.idx],q=questions[qid],ok=value===q[3];
 const feedback=$('.verdict');
 if(!round.practice&&!(qid in state.first))state.first[qid]=ok;
 if(!ok){
  round.wrong=true;btn.classList.add('miss');btn.disabled=true;sfx('bad');
  feedback.className='verdict hint';feedback.innerHTML=`<p><b>Thử lại nhé!</b> ${q[2]}</p>`;
  save();return;
 }
 round.locked=true;if(!round.wrong)round.right++;
 if(!round.practice){add(state.solved,qid);save()}
 $$('.choice').forEach(x=>x.disabled=true);
 btn.classList.add('hit');$('.flyer').classList.add(value?'go-right':'go-left');
 burst(btn);sfx('good');
 const end=round.idx===round.ids.length-1;
 feedback.className='verdict success';
 feedback.innerHTML=`<p><b>${round.wrong?'Đúng rồi!':'Chuẩn luôn!'}</b> ${q[2]}</p><button class="primary" data-act="qnext">${end?(round.practice?'Xem kết quả':'Nhận sao'):'Bay tiếp'} ${icon('next')}</button>`;
 const next=$('[data-act="qnext"]');
 next.focus({preventScroll:true});
 if(next.getBoundingClientRect().bottom>window.innerHeight-8)next.scrollIntoView({block:'nearest',behavior:state.calm?'instant':'smooth'});
}
function quizNext(){
 if(!round?.locked)return;
 if(++round.idx<round.ids.length){ask();return}
 if(round.practice){
  const {right,ids}=round;stopGame();
  resultScreen(0,'Hạ cánh thành công!',`Em đã chọn đúng ngay lần đầu ${right}/${ids.length} câu trong lượt luyện này.`,true);return
 }
 complete(round.id);
}
function complete(id){
 stopGame();const fresh=!state.wins.includes(id);add(state.wins,id);if(fresh)state.gear=id;
 state.active=missions.findIndex((x,i)=>i>0&&!state.wins.includes(i));
 if(state.active<1)state.active=1;
 if(id===8)state.stage=1;
 save();
 const all=state.wins.length===8;
 const learnt=['','Dây rung mới phát ra tiếng. Tần số càng cao, tiếng càng cao. Biên độ càng lớn, tiếng thường càng to.','Khi cả 4 máy cùng bật, phép VÀ mới cho kết quả Đúng.','Em đã thắp đèn bằng tọa độ trên bảng 8 × 8.','Cảm biến phát hiện chuyển động. Biến bước chân ghi lại từng bước.','Các lệnh chạy theo thứ tự nên Gấu Đỏ đã chào đúng lúc.','Trong trò chơi, mỗi lần chạm ma, điểm tăng ngẫu nhiên từ 1 đến 3.','Sự kiện nhấp chuột đã giúp từng con vật cất lời chào.','Nhờ biến, điều kiện và vòng lặp, em đã mở cổng đưa Mây về nhà!'];
 resultScreen(id,all?'Nhà thám hiểm Đảo Rồng':id===8?'Cổng sao đã mở!':`Đảo ${id} tỏa sáng!`,all?'Em đã thu đủ 8 ngôi sao và mở cổng cho Mây về nhà!':learnt[id],false,fresh);
}
function resultScreen(id,title,msg,practice,fresh=false){
 const next=nextId();
 screen(id,`<div class="celebration"><div class="reward">${dragon()}${star}</div>
 <h3>${title}</h3><p>${msg}</p>
 ${practice?'':`<button class="gear-gift" data-act="closet">${icon('coat')} ${fresh?'Nhận được '+gearNames[id]:'Tủ đồ của Mây'} ${icon('next')}</button>`}
 <div class="stars-line" aria-label="${state.wins.length} trên 8 sao">${seq(8,i=>`<img src="assets/sao.svg" class="${state.wins.includes(i+1)?'earned':''}" alt="">`)}</div>
 <div class="reward-actions"><button class="secondary" data-act="home">${icon('map')} Bản đồ</button>
 <button class="primary" data-act="${practice||!next?'stats':'begin'}">${practice||!next?'Thành tích':`Đảo ${next} · ${names[next]}`} ${icon('next')}</button></div>
 ${practice?'':`<button class="again-link" data-act="replay" data-id="${id}">${icon('replay')} Chơi lại đảo này</button>`}</div>`,'result-screen','Chuyến bay của Mây');
 sfx('win');burst($('.reward'),true);
}
function modal(title,html,kind=''){
 panel.className=kind;
 panel.innerHTML=`<div class="panel-top"><h2 id="panel-title">${title}</h2><button class="tool round" data-act="close" aria-label="Đóng">${icon('close')}</button></div><div class="panel-scroll">${html}</div>`;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;
}
function closet(){
 modal('Tủ đồ của Mây',`<p class="note">Mỗi ngôi sao tặng Mây một món đồ. Chạm vào món đã mở để đổi ngay nhé!</p><div class="looks">${gearNames.map((label,i)=>{
  const open=i===0||state.wins.includes(i);
  return `<button data-look="${i}" aria-pressed="${state.gear===i}" ${open?'':'disabled'}><img src="${heroPath(i)}" alt=""><b>${label}</b><small>${open?(i===state.gear?'Đang dùng':'Chọn'):(icon('lock')+' Đảo '+i)}</small></button>`;
 }).join('')}</div>`,'closet');
}
function dress(id){
 if(id!==0&&!state.wins.includes(id))return;
 state.gear=id;save();panel.close();sfx('good');paintMap();
 const img=$('.reward img:first-child');
 if(img){
  img.src=heroPath();
  const gift=$('.gear-gift');if(gift)gift.innerHTML=icon('coat')+' Tủ đồ của Mây '+icon('next');
 }
 burst(map.hidden?img:$('.guide-rong'));
}
function settings(confirm=false){
 if(confirm){
  modal('Chơi từ đầu?',`<p>Tiến độ, số sao và phần tự đánh giá trên trình duyệt này sẽ được xóa. Các tùy chọn âm thanh và hiển thị vẫn giữ nguyên.</p><div class="reward-actions"><button class="secondary" data-act="prefs">Giữ lại</button><button class="primary" data-act="reset">Chơi từ đầu</button></div>`);
  return;
 }
 const opts=[['sound','Âm thanh'],['music','Nhạc nền'],['calm','Giảm chuyển động'],['large','Chữ lớn trong Sổ tay']];
 modal('Cài đặt',`<div class="setting-list">${opts.map(([act,title])=>`<button class="setting" data-setting="${act}" role="switch" aria-checked="${state[act]}"><span>${title}</span><span class="toggle"></span></button>`).join('')}</div>
 <p class="note">${durable?'Tiến độ lưu riêng trên trình duyệt này. Nếu dùng chung máy, em có thể bắt đầu lượt mới.':'Trình duyệt này chỉ giữ tiến độ cho đến khi đóng trang.'}</p>
 <div class="review-actions"><button class="primary" data-act="qr">Mã QR lớp học</button><button class="secondary" data-act="reset-confirm">${icon('replay')} Chơi từ đầu</button></div>`,'prefs');
}
function changeSound(){
 $$('[data-act="sound"]').forEach(b=>{
  b.innerHTML=icon(state.sound?'sound':'mute');
  b.title=(state.sound?'Tắt':'Bật')+' âm thanh';b.setAttribute('aria-label',b.title);
 });
 if(!state.sound){if(audio){audio.close().catch(()=>{});audio=null}}
 else{initAudio();sfx('tap')}
 music();save();document.dispatchEvent(new Event('sound-switch'));
}
const missed=()=>Object.keys(state.first).filter(k=>!state.first[k]).map(Number);
function stats(){
 const score=Object.values(state.first).filter(Boolean).length;
 const answered=Object.keys(state.first).length;
 const repeat=missed();
 modal('Hành trình của em',`<div class="tally"><div>${star}<b>${state.wins.length} / 8</b>Đảo tỏa sáng</div><div><b>${state.solved.length} / 20</b>Câu đã vượt qua</div></div>
 <p class="note">${answered?`Em đã chọn đúng ngay lần đầu ${score}/${answered} câu đã chơi.`:'Chọn một đảo, chơi thử thách và đưa Mây bay qua các khinh khí cầu để nhận sao.'}</p>
 <div class="stamp-list">${seq(8,i=>`<button data-isle="${i+1}"><img src="assets/dao-${i+1}.svg" alt=""><span>${i+1}. ${names[i+1]}</span>${state.wins.includes(i+1)?star:icon('next')}</button>`)}</div>
 <div class="review-actions">${repeat.length?`<button class="primary" data-act="missed">Ôn ${repeat.length} câu cần nhớ</button>`:''}<button class="secondary" data-act="practice">Luyện đủ 20 câu</button></div>
 <p class="note">Lượt luyện riêng không thay đổi số sao hay kết quả lần đầu.</p>`,'stats');
}
let chapter=0;
function book(index=0){
 chapter=index;
 const rate=state.ratings[index]||0;

 const pages=books.map((bk,j)=>`<div class="chapter ${index===j?'selected':''}"><h3>${bk.title}</h3>${bk.items.map((entry,k)=>`<details ${k===0?'open':''}><summary>${entry.title}</summary><div class="read"><p>${entry.definition}</p><p class="example"><b>Ví dụ</b> · ${entry.example}</p>${entry.visual?`<div class="visual">${entry.visual}</div>`:''}
 ${entry.blocks.length?`<div class="codebox">${entry.blocks.map(([type,indent,html])=>`<div style="--nest:${indent}" class="block ${type}">${html}</div>`).join('')}</div>`:''}</div></details>`).join('')}</div>`).join('');
 modal('Sổ tay công nghệ 113',`<div class="manual"><nav aria-label="Chọn chủ đề">${books.map((bk,j)=>`<button data-chapter="${j}" aria-pressed="${j===index}">${j+1}. ${names[j+1]}</button>`).join('')}</nav>
 <div class="manual-body">${pages}<div class="rate"><b>Em thấy chủ đề này thế nào?</b><div>${['Em hiểu rồi','Em hơi nhớ','Em cần giúp'].map((txt,j)=>`<button data-rate="${j+1}" aria-pressed="${rate===j+1}">${txt}</button>`).join('')}</div></div>
 <details class="legend"><summary>Màu khối lệnh Scoolcode</summary><div class="codebox">${['Sự kiện','Chuyển động','Hiển thị','Điều khiển','Cảm biến','Biến','Phép toán'].map((name,i)=>`<span class="block ${['ev','mo','lo','ct','se','va','op'][i]}">${name}</span>`).join('')}</div><p>Khối lệnh minh họa bằng tiếng Việt. Màu trên micro:bit và CoBlocks có thể khác.</p></details>
 <div class="book-actions"><button class="secondary" data-act="text">${state.large?'Chữ thường':'Chữ to hơn'}</button><button class="secondary" data-act="print">${icon('print')} In / Lưu PDF</button></div></div></div>`,'book');
 const current=panel.querySelector('[data-chapter][aria-pressed=true]');
 if(current)current.parentNode.scrollLeft=current.offsetLeft-current.parentNode.offsetLeft-15;
}
function reset(){
 const {sound,music:musicOn,large,calm}=state;
 state={...newState(),sound,music:musicOn,large,calm};save();home();
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button');if(!b||b.disabled)return;
 const d=b.dataset;
 if(d.look!=null){dress(+d.look);return}
 if(d.isle){sfx('tap');openGame(+d.isle);return}
 if(d.answer!=null){answer(+d.answer,b);return}
 if(d.chapter!=null){book(+d.chapter);panel.querySelector('.panel-scroll').scrollTop=0;return}
 if(d.rate){state.ratings[chapter]=+d.rate;save();$$('[data-rate]').forEach(btn=>btn.setAttribute('aria-pressed',btn===b));sfx('good');return}
 if(d.setting){
  state[d.setting]=!state[d.setting];
  if(d.setting==='music'&&state.music)state.sound=true;
  if(d.setting==='sound'&&!state.sound)state.music=false;
  prefs();changeSound();
  $$('[data-setting]').forEach(btn=>btn.setAttribute('aria-checked',!!state[btn.dataset.setting]));return
 }
 if(!d.act)return;
 if(d.act!=='sound'&&d.act!=='qnext')sfx('tap');
 switch(d.act){
  case 'begin':nextId()?openGame(nextId()):stats();break;
  case 'home':home();break;
  case 'stats':stats();break;
  case 'closet':closet();break;
  case 'book':book(activeLab===8?1:Math.max(0,Math.min(6,activeLab-1)));break;
  case 'sound':state.sound=!state.sound;if(!state.sound)state.music=false;changeSound();break;
  case 'prefs':settings();break;
  case 'qr':modal('Quét mã để chơi!', '<div class="class-qr"><img src="assets/qr.svg" alt="Mã QR mở Đảo Rồng"><p>https://tdumii.github.io/cong-nghe-113/</p><button class="secondary" data-act="prefs">Quay lại</button></div>');break;
  case 'close':panel.close();break;
  case 'reset-confirm':settings(true);break;
  case 'reset':reset();break;
  case 'restart':openGame(activeLab,true);break;
  case 'replay':openGame(+d.id,true);break;
  case 'clue':if(round&&!round.locked){const hint=$('.verdict');hint.classList.add('hint');hint.textContent=clues[round.ids[round.idx]]}break;
  case 'qnext':quizNext();break;
  case 'practice':quizStart(0,true,questions.map((q,i)=>i));break;
  case 'missed':quizStart(0,true,missed());break;
  case 'text':state.large=!state.large;prefs();save();b.textContent=state.large?'Chữ thường':'Chữ to hơn';break;
  case 'print':window.print();break;
 }
});
document.addEventListener('keydown',e=>{
 if(panel.open||e.altKey||e.ctrlKey||e.metaKey||e.repeat)return;
 if(e.key==='Escape'&&!play.hidden){home();return}
 if(round&&['1','2'].includes(e.key))$(`[data-answer="${Number(e.key)-1}"]`)?.click();
});
panel.addEventListener('click',e=>{
 if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()}
});
let folded=[];
window.addEventListener('beforeprint',()=>{folded=$$('#panel details:not([open])');folded.forEach(d=>d.open=true)});
window.addEventListener('afterprint',()=>{folded.forEach(d=>d.open=false);folded=[]});
