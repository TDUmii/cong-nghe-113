/* Các phòng thí nghiệm 1–4. Mọi thao tác đều dùng được bằng nút bấm. */
(() => {
  'use strict';
  const labs = window.labs = window.labs || {};
  const repeat = (n, fn) => Array.from({length:n}, (_, i) => fn(i)).join('');
  const icon = (path, view='0 0 24 24') => `<svg viewBox="${view}" aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
  const speaker = icon('<path d="m3 9 4 0 5-4v14l-5-4H3zM16 8q4 4 0 8M19 5q7 7 0 14"/>');
  const retry = icon('<path d="M4 5v6h6M4 11a8.5 8.5 0 1 1 2.5 7"/>');
  const light = icon('<path d="M9 18v-1.5c0-2-4-3-4-8a7 7 0 0 1 14 0c0 5-4 6-4 8V18zm1 3h4"/>');
  const shell = (root, extra, html) => {
    root.innerHTML = `<div class="la-game la-${extra}">${html}</div>`;
    const stage = root.firstElementChild;
    return selector => stage.querySelector(selector);
  };
  const whale = `<svg class="la-whale" width="190" viewBox="0 0 200 157" aria-hidden="true">
    <defs><linearGradient id="la-ocean" x2="0" y2="1"><stop stop-color="#8bf6ff"/><stop offset="1" stop-color="#15a1e9"/></linearGradient></defs>
    <g stroke-width="3.4" stroke="#164572" stroke-linejoin="round">
    <path d="M151 95Q162 89 161 73Q158 58 146 53Q162 45 174 60Q177 41 195 40Q199 70 179 76Q184 103 158 118" fill="url(#la-ocean)"/>
    <path d="M19 92C14 48 52 26 92 31Q124 34 142 73Q153 97 175 86Q175 128 101 137C60 143 19 123 19 92Z" fill="url(#la-ocean)"/>
    <path fill="#eeffff" stroke="none" d="M21 95Q49 114 95 105Q126 99 148 117Q131 131 98 135Q29 141 21 95Z"/>
    <path d="M112 89Q150 86 152 111Q126 115 112 100" fill="#50d9fc"/>
    <path d="M63 88q8 11 17 0" fill="none" stroke-linecap="round"/>
    <g fill="#143559"><ellipse cx="43" cy="80" rx="5.5" ry="7"/><ellipse cx="98" cy="78" rx="5.5" ry="7"/></g>
    <g fill="white" stroke="none"><circle cx="42" cy="77" r="2.5"/><circle cx="97" cy="75" r="2.5"/><ellipse cx="58" cy="44" rx="12" ry="4" transform="rotate(-19 58 44)" opacity=".7"/></g>
    <g fill="#ff9aa6" stroke="none"><ellipse cx="36" cy="94" rx="8" ry="4"/><ellipse cx="104" cy="92" rx="8" ry="4"/></g>
    <path d="M74 27Q71 5 54 14M79 26Q86 3 100 9" fill="none" stroke="#90f6ff" stroke-width="7" stroke-linecap="round"/>
    <path d="M9 127q10 9 20 0m121 6q10 9 20 0m-65 14q6 5 15 0" fill="none" stroke="#c0faff" stroke-width="4" stroke-linecap="round"/>
    </g></svg>`;
  labs[1] = (root, api) => {
    // Change just one property for each comparison. The string moves in slow motion.
    const $ = shell(root,'sound-trip',`<div class="st-title"><h3></h3><b class="la-count"></b></div>
      <div class="st-scene"><div class="st-water">${whale}<i></i><i></i><i></i><span class="st-mum" hidden></span></div>
      <div class="st-speech kid-words" role="status" aria-live="polite"></div></div>
      <div class="st-work"></div>
      <div class="st-end"><div class="st-info" role="status" aria-live="polite"></div><button class="primary st-next" hidden></button></div>
      <div class="st-muted" hidden>Muốn nghe tiếng đàn? Bấm hình loa ở trên nhé.</div>`);
    const notes=[];let latest;
    let step=0,heard=new Set(),stopAudio,frame,until,done=false,sounding=false,found=0,pitch=null,force=null;
    const work=$('.st-work'), next=$('.st-next'),info=$('.st-info'),scene=$('.st-scene');
    const intro=['Vì sao đàn kêu?', 'Tiếng cao, tiếng trầm', 'Tiếng to, tiếng nhỏ', 'Chơi 2 nốt để gọi mẹ'];
    const aim=(key,where,auto=false)=>api.coach(key,where,null,auto);
    const onWire=i=>'[data-wire="'+i+'"]';
    const peg=x=>`<circle cx="${x}" cy="40" r="11" fill="#6b3526"/><circle cx="${x}" cy="38" r="9" fill="#ffcb50" stroke="#7b3a22" stroke-width="2"/><circle cx="${x-2}" cy="36" r="3" fill="#fff2af"/>`;
    function wire(i,label,sub){
      return `<button type="button" class="st-wire" data-wire="${i}">
      <span class="st-bar"><svg viewBox="0 0 340 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M25 40H315" stroke="#ffcfa7" opacity=".65" stroke-width="2" stroke-dasharray="6 6"/>
      <path class="st-string" d="M25 40Q170 40 315 40" stroke="#fff4ad" stroke-linecap="round" stroke-width="5" fill="none"/>
      ${peg(24)}${peg(316)}</svg></span>
      <span class="st-label">${speaker}<b>${label}</b></span><small>${sub}</small></button>`
    }
    function quiet(){
      cancelAnimationFrame(frame);clearTimeout(until);stopAudio?.();stopAudio=null;sounding=false;
      work.querySelectorAll('.st-string').forEach(p=>p.setAttribute('d','M25 40Q170 40 315 40'));
      work.querySelectorAll('.ringing').forEach(b=>b.classList.remove('ringing'));scene.classList.remove('st-playing');
    }
    function hear(node,high,strong,ms){
      quiet();sounding=true;
      const hz=high===null?330:high?440:220;
      latest=api.renderNote(hz, strong===null ? .085 : strong ? .145 : .024,ms/1000);
      stopAudio=api.playNote(latest);
      node?.classList.add('ringing');scene.classList.add('st-playing');
      const line=node?.querySelector('.st-string'),begin=performance.now();
      const span=strong===null?21:strong?32:9,cycles=high===null?2.8:high?3.8:1.9;
      function animate(t){
        if(!line||!sounding)return;
        const k=Math.max(0,t-begin)/ms;
        const h=span*2*Math.sin(2*Math.PI*cycles*(t-begin)/1000)*(1-.52*Math.min(1,k));
        line.setAttribute('d',`M25 40Q170 ${40+h} 315 40`);
        frame=requestAnimationFrame(animate);
      }
      if(line&&!document.documentElement.classList.contains('calm'))frame=requestAnimationFrame(animate);
      until=setTimeout(()=>{quiet();if(step===0)finishFirst(false)},ms);
    }
    function say(text,ok=false){
      info.innerHTML=text;info.classList.toggle('st-learned',ok);
    }
    function proceed(label){
      next.textContent=label+' →';next.hidden=false;
    }
    function finishFirst(touched){
      quiet();
      $('.st-label b').textContent='Gảy lại';
      $('.st-wire small').textContent='Dây đã dừng';
      say('<b>Em đã tìm ra rồi!</b> Dây rung thì có tiếng.',true);
      aim('quiet','.st-next');
      proceed('Thử hai dây');
    }
    function learn(i,node){
      if(step===0){
        if(sounding){finishFirst(true);return}
        hear(node,null,null,5200);
        $('.st-label b').textContent='Chặn dây';
        $('.st-wire small').textContent='Dây đang rung · Có tiếng đàn';
        aim('hold',onWire(0));say('Nhìn dây đàn rung lên, rồi rung xuống.');if(next.hidden===false)next.hidden=true;
        return;
      }
      if(step===1||step===2){
        const speed=step===1;
        hear(node,speed?i:null,speed?null:i,1700);
        heard.add(i);node.classList.add('st-tried');
        const result=speed?(i?'Rung nhanh → Tiếng cao':'Rung chậm → Tiếng trầm'):(i?'Gảy mạnh → Tiếng to':'Gảy nhẹ → Tiếng nhỏ');
        node.querySelector('small').textContent=result;
        if(heard.size===1){
          aim(speed?(i?'slow':'fast'):(i?'soft':'hard'),onWire(1-i));
          say(`<b>${result}.</b> Thử ô bên cạnh nhé.`);
        }else{
          aim(speed?'pitchok':'loudok','.st-next');
          say(speed?'<b>Tần số</b> là số lần dây rung trong 1 giây.':'Dây bật ra xa nhất bao nhiêu? Khoảng đó gọi là <b>biên độ</b>.',true);
          proceed(speed?'Thử gảy nhẹ':'Gọi mẹ cá voi');
        }
      }
    }
    function render(){
      quiet();heard.clear();next.hidden=true;
      const title=intro[step];
      $('.st-title h3').textContent=title;$('.la-count').textContent=`Bước ${step+1}/4`;

      if(step<3){
        const labels=[['Gảy dây đàn'],['Dây rung chậm','Dây rung nhanh'],['Gảy nhẹ','Gảy mạnh']][step];
        work.innerHTML=`<div class="st-deck">${labels.map((l,i)=>wire(i,l,step?'Chạm để nghe':'Chạm vào dây nhé!')).join('')}</div><div class="st-slow">Mây chiếu chậm để em nhìn rõ dây rung.</div>`;
        say(['<b>Trước khi gảy</b> · Dây đứng yên. Đàn im lặng.', 'Em gảy hai dây mạnh như nhau.','Em thử cùng một nốt, chỉ đổi cách gảy.'][step]);
        aim(['pluck','pitch','loud'][step],onWire(0),step===0);
      }else{
        work.innerHTML=`<div class="st-compose">${[['Chọn dây','Rung chậm','Rung nhanh'],['Cách gảy','Gảy nhẹ','Gảy mạnh']].map((row,k)=>`<div><b>${row[0]}</b><div>${row.slice(1).map((v,i)=>`<button data-pick-note="${k}-${i}" aria-pressed="false">${v}</button>`).join('')}</div></div>`).join('')}</div>
        <div class="st-actions"><button class="secondary st-example">${speaker} Nghe mẫu</button><button class="primary st-send" disabled>Gảy đàn</button></div>`;
        say('Bấm <b>Nghe mẫu</b>. Em thử chơi giống như vậy nhé!');aim('note1','[data-pick-note="0-1"]');
      }
      if(step>0){$('.st-title h3').tabIndex=-1;$('.st-title h3').focus({preventScroll:true});if($('.st-title').getBoundingClientRect().top<0)$('.st-title').scrollIntoView({block:'start'})}
    }
    function helpNote(){
      const pair=pitch!==1-found?'0-'+(1-found):force!==found?'1-'+found:null;
      const which='note'+(found+1)+(pitch===null?'':force===null?'b':'c');
      aim(which,pair?'[data-pick-note="'+pair+'"]':'.st-send');
    }
    function choose(btn){
      if(done)return;
      const [key,value]=btn.dataset.pickNote.split('-').map(Number);
      if(key===0)pitch=value;else force=value;
      btn.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      $('.st-send').disabled=pitch===null||force===null;
      helpNote();say(pitch===null?'Chọn thêm một dây đàn.':force===null?'Còn một ô cần chọn.':'Em có thể đổi lựa chọn trước khi gảy.');
    }
    function send(){
      if(done||pitch===null||force===null)return;
      hear(null,pitch,force,1050);
      const outcome=`Tiếng vừa rồi ${pitch?'cao':'trầm'} và ${force?'to':'nhỏ'}.`;
      if(pitch!==1-found||force!==found){
        const clue=pitch!==1-found?(found?'Muốn tiếng trầm, thử dây rung chậm hơn.':'Muốn tiếng cao, thử dây rung nhanh hơn.'):(found?'Muốn tiếng to, hãy gảy mạnh hơn.':'Muốn tiếng nhỏ, hãy gảy nhẹ hơn.');
        const part=pitch!==1-found;
        aim(part?(found?'lower':'higher'):(found?'harder':'softer'),'[data-pick-note="'+(part?'0-'+(1-found):'1-'+found)+'"]');
        say(`<b>${outcome}</b> Em thử lại nhé!`);return;
      }
      notes.push(latest);api.burst($('.la-whale'));found++;
      if(found===1){
        say('<b>Đúng nốt đầu rồi!</b> Còn một nốt nữa thôi.',true);
        pitch=null;force=null;work.querySelectorAll('[data-pick-note]').forEach(b=>b.setAttribute('aria-pressed','false'));
        $('.st-send').disabled=true;helpNote();
        $('.st-send').textContent='Gọi mẹ';
      }else{
        done=true;
        const clip=new Float32Array(notes[0].length+notes[1].length+3307);
        clip.set(notes[0]);clip.set(notes[1],notes[0].length+3307);
        work.innerHTML=`<div class="st-record"><div><b>Máy nhớ hai nốt của em.</b><p>Máy tính và đĩa CD lưu âm thanh bằng số 0 và số 1.</p></div><button class="secondary st-replay">${speaker} Nghe lại</button></div>`;
        $('.st-replay').onclick=()=>{
          quiet();aim('cd','.st-next');stopAudio=api.playNote(clip);scene.classList.add('st-playing');
          $('.st-replay').textContent='Nốt cao, nhỏ';
          until=setTimeout(()=>{ $('.st-replay').textContent='Nốt trầm, to';until=setTimeout(()=>{quiet();$('.st-replay').innerHTML=speaker+' Nghe lại'},1050) },1200);
        };
        $('.st-mum').hidden=false;$('.st-mum').innerHTML=whale.replaceAll('la-ocean','st-mother');
        scene.classList.add('st-together');
        aim('mum','.st-replay');
        say('<b>Em chơi được rồi!</b> Nốt đầu cao và nhỏ. Nốt sau trầm và to.',true);
        proceed('Đố vui');
      }
    }
    work.onclick=e=>{
      const b=e.target.closest('button');if(!b||b.disabled||done)return;
      if(b.dataset.wire!=null)learn(+b.dataset.wire,b);
      else if(b.dataset.pickNote!=null)choose(b);
      else if(b.matches('.st-example'))hear(null,1-found,found,1100);
      else if(b.matches('.st-send'))send();
    };
    next.onclick=()=>{if(step===3&&done)api.win();else if(step<3){step++;render()}};
    function sync(){ $('.st-muted').hidden=api.audible();if(!api.audible()&&sounding&&step===0)finishFirst(false); }
    document.addEventListener('sound-switch',sync);render();sync();
    return ()=>{quiet();document.removeEventListener('sound-switch',sync)};
  };


  const monitor = () => `<svg viewBox="0 0 112 104" aria-hidden="true" class="la-monitor">
    <g stroke="#132e53" stroke-width="3.7" stroke-linejoin="round">
    <path d="M47 73h18l4 16 13 2q5 1 5 6H25q0-5 5-6l13-2Z" fill="#a5c6dc"/>
    <rect x="5" y="6" width="102" height="74" rx="12" fill="#edf9ff"/>
    <rect class="la-display" x="12" y="13" width="88" height="56" rx="7"/>
    <path d="M52 74h8" stroke-width="3" stroke-linecap="round"/>
    <g class="la-sleep" fill="none" stroke="#93a9cc" stroke-width="4" stroke-linecap="round"><path d="M29 39q5 6 12 0m30 0q6 6 12 0M51 52q6-4 11 0"/></g>
    <g class="la-awake" fill="#06435a" stroke="none"><ellipse cx="35" cy="37" rx="4" ry="6"/><ellipse cx="77" cy="37" rx="4" ry="6"/><path d="M47 45Q56 61 65 45Z"/><ellipse cx="28" cy="47" rx="7" ry="3" fill="#ff8993"/><ellipse cx="84" cy="47" rx="7" ry="3" fill="#ff8993"/></g>
    </g></svg>`;
  labs[2] = (root, api) => {
    const $ = shell(root,'logic',`
      ${lessonBar()}
      <div class="la-head"><strong>Nút ghi số nào thì máy đó sẽ đổi.</strong><b class="la-count"></b></div>
      <div class="la-room">
        <div class="la-terminals">${repeat(4,i=>`<div class="la-terminal" data-pc="${i}">${monitor()}<span></span></div>`)}</div>
        <div class="la-equation"><b>Đủ 4 máy?</b><span></span></div>
      </div>
      <div class="la-switches">${repeat(4,i=>`<button type="button" data-switch="${i}">${icon('<path d="M12 3v9m-5-6a8.4 8.4 0 1 0 10 0"/>')}<span>Máy ${i+1}${i<3?' và '+(i+2):''}</span></button>`)}</div>
      <div class="la-foot"><button type="button" class="secondary la-undo" aria-label="Làm lại lượt này">${retry} Làm lại</button><span role="status">Máy đang tắt sẽ bật. Máy đang bật sẽ tắt.</span><button type="button" class="secondary la-help">${light} Gợi ý</button><button class="primary la-forward" hidden>Chơi tiếp →</button></div>`);
    const puzzles = [[0,0,1,1],[0,1,0,1],[1,0,1,1]];
    let n=0, state=puzzles[0].slice(), locked=false, timer;
    const message = text => $('.la-foot span').textContent = text;
    const which=()=> '[data-switch="'+state.indexOf(0)+'"]';
    const direct=()=>api.coach('powerhint'+state.indexOf(0),which());
    function paint() {
      $('.la-count').textContent = 'Lượt '+(n+1)+'/3';
      state.forEach((v,i)=>{
        const pc = $('[data-pc="'+i+'"]');
        pc.classList.toggle('la-on',!!v);
        pc.lastElementChild.textContent = (i+1)+' · '+(v?'Bật':'Tắt');
      });
      $('.la-equation span').textContent = state.every(Boolean) ? 'Đủ rồi!' : 'Còn thiếu '+state.filter(v=>!v).length+' máy';
      $('.la-room').classList.toggle('la-charged',state.every(Boolean));
    }
    function highlight(i) {
      state.forEach((_,j)=>$('[data-pc="'+j+'"]').classList.toggle('la-linked', i===j || i+1===j));
    }
    state.forEach((_,i)=>{
      const b = $('[data-switch="'+i+'"]');
      b.onmouseenter = b.onfocus = () => highlight(i);
      b.onmouseleave = b.onblur = () => highlight(-2);
      b.onclick = () => {
        if(locked) return;
        state = state.map((v,j)=>i===j||i+1===j ? 1-v : v);
        paint();
        if(!state.every(Boolean)) {
          api.sfx('tap');
          const off = state.map((v,j)=>v?null:j+1).filter(Boolean);
          message('Máy '+off.join(', ')+' còn tắt.');direct();
          return;
        }
        locked=true; api.sfx('good'); api.burst($('.la-equation'));
        message('Máy 1 VÀ 2 VÀ 3 VÀ 4 đều sáng!');
        $('.la-help').hidden=$('.la-undo').hidden=true;
        if(n===2){api.win();return}
        $('.la-forward').hidden=false;
        api.coach('together','.la-forward');
        $('.la-forward').focus({preventScroll:true});
      };
    });
    $('.la-forward').onclick=()=>{
      if(!locked||n>=2)return;
      state=puzzles[++n].slice();locked=false;
      $('.la-forward').hidden=true;$('.la-help').hidden=$('.la-undo').hidden=false;
      message('Một nút có thể đổi hai máy.');paint();
      api.coach(n===1?'power2':'power3',which());
    };
    $('.la-undo').onclick = ()=>{ if(locked)return; state=puzzles[n].slice(); paint(); api.sfx('tap'); message('Mình thử lại từ đây nhé.');direct(); };
    $('.la-help').onclick = ()=>{
      if(locked) return;
      const i=state.indexOf(0);
      const button = $('[data-switch="'+i+'"]');
      message('Thử nút “'+button.textContent.trim()+'” để bật máy '+(i+1)+'.');
      direct();api.point();button.focus({preventScroll:true}); api.sfx('tap');
    };
    paint();api.coach('power',which(),null,true); return () => clearTimeout(timer);
  };

  labs[3] = (root, api) => {
    const pattern = ['01100110','11111111','11111111','11111111','01111110','00111100','00011000','00000000'];
    const targets = [[2,3],[5,0],[7,2],[1,4],[4,6]];
    const $=shell(root,'pixels',`
      ${lessonBar()}
      <div class="la-head"><strong>Số đầu tiên là 0.</strong><b class="la-count"></b></div>
      <div class="la-workbench">
       <div class="la-chip">
        <div class="la-matrix"><i></i>${repeat(8,x=>`<b data-x="${x}">${x}</b>`)}
        ${repeat(8,y=>`<b data-y="${y}">${y}</b>`+repeat(8,x=>`<button type="button" class="la-led" data-cell="${x}-${y}" aria-label="Cột ${x}, hàng ${y}"></button>`))}</div>
       </div>
       <div class="la-directions">
         <div class="la-target"><span>Cột ↓ <b></b></span><span>Hàng → <b></b></span></div>
         <div class="la-live" aria-hidden="true">Ô cần tìm <b>(2, 3)</b></div>
         <div class="la-collect" aria-hidden="true">${repeat(5,()=>'<i></i>')}</div>
         <p role="status">Ô cần chạm là nơi hai vệt sáng gặp nhau.</p>
         <button type="button" class="secondary la-guide">${light} Chỉ đường</button>
       </div>
      </div>`);
    let index=0, locked=false, timer;
    const tip = msg => $('.la-directions p').textContent=msg;
    const cell = (x,y) => $('[data-cell="'+x+'-'+y+'"]');
    function guide(active) {
      const [x,y]=targets[index];
      $('.la-matrix').querySelectorAll('.la-lit-guide,.la-beacon,.la-col,.la-row').forEach(el=>el.classList.remove('la-lit-guide','la-beacon','la-col','la-row'));
      if(active) {
        $('[data-x="'+x+'"]').classList.add('la-lit-guide');
        $('[data-y="'+y+'"]').classList.add('la-lit-guide');
        for(let i=0;i<8;i++) {
          cell(x,i).classList.add('la-lit-guide','la-col');
          cell(i,y).classList.add('la-lit-guide','la-row');
        }
        cell(x,y).classList.add('la-beacon');
      }
    }
    function nextTarget() {
      const [x,y]=targets[index];
      $('.la-count').textContent = index+'/5 đèn';
      $('.la-target span:first-child b').textContent=x;
      $('.la-target span:last-child b').textContent=y;
      $('.la-live').textContent='Cột ở trên. Hàng ở bên trái.';
      $('.la-matrix').querySelectorAll('.la-goal-axis').forEach(el=>el.classList.remove('la-goal-axis'));
      $('[data-x="'+x+'"]').classList.add('la-goal-axis');
      $('[data-y="'+y+'"]').classList.add('la-goal-axis');
      const show=()=>guide(true);
      if(index===0)show();
      api.coach('led'+index,cell(x,y),show,index===0);

    }
    $('.la-guide').onclick=()=>{ if(locked)return; guide(true); api.sfx('tap');tip('Chạm ô nơi hai vệt gặp nhau.');api.point(); };
    pattern.forEach((row,y)=>[...row].forEach((value,x)=>{
      const b=cell(x,y);
      const preview = () => {
        if(locked) return;
        $('.la-live').textContent='Cột '+x+' · Hàng '+y;
        $('.la-matrix').querySelectorAll('.la-my-axis').forEach(el=>el.classList.remove('la-my-axis'));
        $('[data-x="'+x+'"]').classList.add('la-my-axis');
        $('[data-y="'+y+'"]').classList.add('la-my-axis');
      };
      b.onpointerenter=b.onfocus=preview;
      const missing = targets.some(([u,v])=>x===u&&y===v);
      if(value==='1'&&!missing) b.classList.add('la-active-led');
      b.onclick=()=>{
        if(locked)return;
        preview();
        const [tx,ty]=targets[index];
        if(x!==tx||y!==ty) {
          const direction = x!==tx ? (x<tx?'sang phải':'sang trái') : (y<ty?'xuống dưới':'lên trên');
          tip(`Từ ô vừa chạm, đi ${direction} ${Math.abs(x!==tx?x-tx:y-ty)} ô${x!==tx&&y!==ty?' rồi dò đến hàng '+ty:''}.`);
          guide(true);api.coach('ledhelp',cell(tx,ty));
          api.sfx('bad');
          b.animate?.([{outline:'3px solid #ffbd73'},{outline:'3px solid transparent'}],{duration:650});
          return;
        }
        guide(false); b.classList.remove('la-beacon'); b.classList.add('la-active-led','la-found');
        $('.la-collect').children[index].classList.add('la-earned');
        api.burst(b); api.tone([392,494,587,659,784][index],0.28,0.4);
        if(++index===targets.length) {
          locked=true;
          $('.la-count').textContent='5/5 đèn'; tip('Trái tim đã sáng trọn vẹn!');
          $('.la-matrix').classList.add('la-heartbeat'); $('.la-guide').disabled=true;
          api.win();
        } else {
          $('.la-matrix').querySelectorAll('.la-my-axis').forEach(el=>el.classList.remove('la-my-axis'));
          tip('Đúng rồi! Tìm thêm một ô nhé.');nextTarget();
        }
      };
      b.onkeydown = e => {
        const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
        if(!d)return;
        e.preventDefault(); cell((x+d[0]+8)%8,(y+d[1]+8)%8).focus();
      };
    }));
    nextTarget(); return ()=>clearTimeout(timer);
  };

  const runner = `<svg class="la-runner" viewBox="0 0 85 96" aria-hidden="true">
   <g stroke="#173f66" stroke-width="3.2" stroke-linejoin="round">
    <path d="M28 42Q12 55 10 74Q1 80 6 88Q18 88 22 73L36 61" fill="#f78947"/>
    <path d="M31 64L22 80Q6 83 14 91H34L44 69M49 64L60 80Q75 81 70 91H50L39 70" fill="#eeeef8"/>
    <path d="M24 67Q16 36 42 36Q67 36 61 67Q48 79 24 67Z" fill="#ffb431"/>
    <path d="M20 49Q6 54 13 64L29 61M58 45Q68 26 79 37Q81 48 61 57" fill="#f9f5ef"/>
    <path d="M42 16V5" stroke-width="4"/><circle cx="42" cy="6" r="4" fill="#ffae31"/>
    <rect x="10" y="14" width="64" height="36" rx="16" fill="#e8faff"/>
    <rect x="17" y="20" width="50" height="25" rx="11" fill="#173f66"/>
    <path d="M30 30v4m24-4v4m-15 1q3 4 6 0" stroke="#79fff4" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M37 59h10" stroke="#c35516" stroke-linecap="round"/></g></svg>`;
  const hills = `<svg class="la-hills" viewBox="0 0 820 142" preserveAspectRatio="none" aria-hidden="true">
   <path fill="#fff" opacity=".88" d="M29 46Q17 31 43 31Q56 5 85 29Q117 27 113 46ZM553 34Q547 18 566 20Q589 -5 613 21Q637 18 639 34Z"/>
   <path fill="#64c2bc" d="M-10 110L121 49Q145 37 166 50L250 98L392 45Q420 29 441 45L595 107L715 44Q739 29 756 41L844 85V129H-10Z"/>
   <path fill="#9de9a1" d="M0 74Q86 39 210 84T450 84T665 76T830 72V128H0Z"/>
   <g stroke="#4bb27c" stroke-width="5" fill="none" stroke-linecap="round"><path d="M76 90l-6-9m10 10 4-10M614 94l-5-7m9 6 5-9M335 82l-4-8m8 7 3-7"/></g>
   <path fill="#4dc489" d="M0 110Q83 94 225 104T522 103T830 103V142H0Z"/>
   <rect x="0" y="116" width="820" height="26" fill="#ffe2a0"/><path d="M0 116H820" stroke="#fff1bc" stroke-width="7"/>
   <path d="M746 112V27" stroke="#27567b" stroke-width="5" stroke-linecap="round"/><path d="M748 28H802L785 46L802 63H748" fill="#ff5b50"/><circle cx="746" cy="25" r="6" fill="#ffd154"/>
   </svg>`;
  const ledDigits = ['0111010001100011000101110','0010001100001000010001110','1111000001011101000011111','1111000001011100000111110','1001010010111110001000010','1111110000111100000111110','0111010000111101000101110','1111100010001000100001000','0111010001011101000101110','0111010001011110000101110'];
  const heart='0101011111111110111000100';
  labs[4] = (root,api) => {
    const $ = shell(root,'stepper',`
      ${lessonBar()}
      <div class="la-head"><strong>Mỗi lần lắc, thêm 1 bước.</strong><b class="la-count">0/8 bước</b></div>
      <div class="la-trail">${hills}<div class="la-track">${repeat(9,()=>'<i></i>')}</div>${runner}</div>
      <div class="la-run-ui">
        <div class="la-device">
          <button type="button" class="la-pin-a" aria-label="Nút A, hiện trái tim">A</button>
          <div class="la-mini-matrix" aria-hidden="true">${repeat(25,()=>'<i></i>')}</div>
          <button type="button" class="la-pin-b" aria-label="Nút B, xem số bước">B</button>
          <div class="la-ports">${repeat(5,()=>'<i></i>')}</div>
        </div>
        <div class="la-beats">
          <div class="la-beat-controls"><button type="button" class="primary la-shake">${icon('<path d="M4 5 1 8l3 3M20 13l3 3-3 3M8 6v12q0 2 2 2h4q2 0 2-2V6q0-2-2-2h-4Q8 4 8 6Z"/>')} Lắc +1</button>
          <button type="button" class="secondary la-tempo" aria-pressed="false">Bật nhịp</button></div>
          <div class="la-meter" hidden><i></i><b></b></div>
          <p role="status">Bấm Lắc trên màn hình. Em không cần lắc máy thật.</p>
        </div>
      </div>
      <div class="la-keys">Đây là micro:bit, một máy tính nhỏ. A hiện trái tim. B hiện số bước.</div>`);
    const getStatus = msg => $('.la-beats p').textContent=msg;
    let steps=0, rhythm=false, start=0, timer, beatTimer, bonus=0;
    const period=950;
    const paint = bits => [...$('.la-mini-matrix').children].forEach((led,i)=>led.classList.toggle('la-lit',bits[i]==='1'));
    const beat = () => { if(!document.hidden)api.tone(490,0.07,0.15); };
    function stopBeat() { clearInterval(beatTimer); $('.la-meter').hidden=true; }
    $('.la-tempo').onclick = () => {
      if(steps>=8)return;
      rhythm=!rhythm; $('.la-tempo').setAttribute('aria-pressed',String(rhythm));
      $('.la-tempo').textContent=rhythm?'Tắt nhịp':'Bật nhịp';
      stopBeat();
      if(rhythm) {
        getStatus('Lắc khi chấm chạm giữa vạch vàng. Lệch nhịp vẫn được tính bước!');
        $('.la-meter').hidden=false; start=performance.now();
        beatTimer=setInterval(beat,period); beat(); $('.la-shake').focus({preventScroll:true});
      } else getStatus('Đi tự do, không cần theo nhịp.');
    };
    const shake = () => {
      if(steps>=8)return;
      steps++;api.coach('moresteps','.la-shake');
      paint(ledDigits[steps]); $('.la-count').textContent=steps+'/8 bước';
      $('.la-runner').style.left=(7+steps*10.5)+'%';
      $('.la-track').children[steps].classList.add('la-passed');
      const onBeat = rhythm && Math.abs(((performance.now()-start+period/2)%period)-period/2)<165;
      if(onBeat) {bonus++; api.burst($('.la-runner'));}
      api.tone([294,330,370,392,440,494,554,587][steps-1],0.2,0.35);
      if(!document.documentElement.classList.contains('calm') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $('.la-device').animate([{transform:'rotate(0)'},{transform:'rotate(-7deg)'},{transform:'rotate(6deg)'},{transform:'rotate(0)'}],{duration:240});
        $('.la-runner').animate([{bottom:'15%'},{bottom:'29%'},{bottom:'15%'}],{duration:295});
      }
      getStatus((onBeat?'Đúng nhịp! ':'')+'Số bước · '+(steps-1)+' + 1 = '+steps+'. '+(rhythm?'Trúng nhịp '+bonus+' lần.':'Còn '+(8-steps)+' bước nữa!'));
      if(steps===8) {
        stopBeat(); $('.la-shake').disabled=true; $('.la-tempo').disabled=true;
        getStatus('Về đích rồi! Cảm biến đã nhận đủ 8 lần lắc.'+(rhythm?' Trúng nhịp '+bonus+' lần.':''));
        api.burst($('.la-runner')); api.win();
      }
    };
    $('.la-pin-a').onclick=()=>{ if(steps===8)return; paint(heart);api.coach('heart','.la-pin-b'); api.sfx('tap'); getStatus('Nút A hiện trái tim. Số bước vẫn là '+steps+'.'); };
    $('.la-pin-b').onclick=()=>{ if(steps===8)return; paint(ledDigits[steps]);api.coach('steps','.la-shake'); api.sfx('tap'); getStatus('Em đã đi '+steps+' bước.'); };
    $('.la-shake').onclick=shake;
    const handleKey = e => {
      if(e.code!=='Space'||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||!root.isConnected||!root.getClientRects().length) return;
      if (document.querySelector('dialog[open]') && !root.closest('dialog[open]'))return;
      if(e.target.closest('input,select,textarea,[contenteditable],button:not(.la-shake),a'))return;
      e.preventDefault(); if(!e.repeat)shake();
    };
    document.addEventListener('keydown',handleKey);
    $('.la-track').firstElementChild.classList.add('la-passed'); paint(ledDigits[0]);api.coach('walk','.la-shake',null,true);
    return () => { document.removeEventListener('keydown',handleKey); clearTimeout(timer); stopBeat(); };
  };
})();
