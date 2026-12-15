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
    const $ = shell(root, 'music', `
      <div class="la-head"><strong>Chỉnh sóng xanh trùng với sóng vàng để gọi cá voi.</strong><b class="la-count"></b></div>
      <div class="la-sonar">
        <div class="la-sea">${whale}<i></i><i></i><i></i></div>
        <div class="la-scope">
          <svg class="la-wave" viewBox="0 0 440 130" preserveAspectRatio="none" aria-hidden="true"><path id="la-tone-line"/><path id="la-goal-line"/></svg>
          <div class="la-legend"><button class="la-sample" type="button">${speaker} Nghe mẫu</button><button class="la-mine" type="button">${speaker} Sóng của em</button></div>
        </div>
      </div>
      <div class="la-dials">${['Tần số','Biên độ'].map((title,i) => `
        <div><label for="la-dial${i}">${title}<span></span></label>
        <input type="range" id="la-dial${i}" min="0" max="2" step="1" value="1" aria-label="${title}">
        <div class="la-scale">${(i ? ['Nhỏ','Vừa','To'] : ['Trầm','Vừa','Cao']).map((v,j)=>`<button data-axis="${i}" data-value="${j}">${v}</button>`).join('')}</div></div>`).join('')}
      </div>
      <div class="la-foot"><span role="status"></span><button type="button" class="primary la-call">${speaker} Gọi cá voi</button></div>`);
    const goals = [[2,0],[0,2],[1,1]];
    let round = 0, locked = false, timer;
    const read = () => [+$('#la-dial0').value, +$('#la-dial1').value];
    const play = ([f,a]) => api.tone([220,330,440][f],0.52,[0.12,0.32,0.62][a]);
    const drawWave = ([f,a]) => 'M'+Array.from({length:441},(_,x)=>x+','+(65+Math.sin(x*Math.PI*(f+2)*2/440)*[15,33,54][a]).toFixed(2)).join(' L');
    function redraw() {
      const actual = read(), target = goals[round];
      $('.la-count').textContent = `Âm ${round+1}/3`;
      $('#la-tone-line').setAttribute('d',drawWave(actual));
      $('#la-goal-line').setAttribute('d',drawWave(target));
      $('.la-sample').setAttribute('aria-label',`Nghe mẫu, tiếng ${['trầm','vừa','cao'][target[0]]}, âm lượng ${['nhỏ','vừa','to'][target[1]]}`);
      actual.forEach((v,i) => {
        const value = i ? ['Nhỏ','Vừa','To'][v] : ['Trầm','Vừa','Cao'][v];
        const control = $('#la-dial'+i);
        control.style.setProperty('--la-pct',v*50+'%');
        control.setAttribute('aria-valuetext',value);
        control.previousElementSibling.lastElementChild.textContent = i ? value : [220,330,440][v]+' Hz';
        control.nextElementSibling.querySelectorAll('button').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===v)));
      });
      const f = target[0]-actual[0], a = target[1]-actual[1];
      $('.la-foot span').textContent = f ? (f>0?'Tăng tần số để tiếng cao hơn.':'Giảm tần số để tiếng trầm hơn.') :
        a ? (a>0?'Tăng biên độ cho âm to hơn.':'Giảm biên độ cho âm nhỏ hơn.') : 'Hai sóng trùng rồi. Gọi bạn ấy nào!';
      $('.la-sonar').classList.toggle('la-match', !f && !a);
    }
    function change() { if(locked) return; redraw(); play(read()); }
    [0,1].forEach(i => $('#la-dial'+i).oninput=change);
    $('.la-dials').onclick = e => {
      const button = e.target.closest('button');
      if(!button || locked) return;
      $('#la-dial'+button.dataset.axis).value = button.dataset.value;
      change();
    };
    $('.la-sample').onclick = () => play(goals[round]);
    $('.la-mine').onclick = () => play(read());
    $('.la-call').onclick = () => {
      if(locked) return;
      if(!goals[round].every((v,i)=>v===read()[i])) {
        api.sfx('bad'); redraw();
        if(!document.documentElement.classList.contains('calm')) $('.la-foot span').animate?.([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:240});
        return;
      }
      locked = true;
      $('.la-call').disabled = true;
      [0,1].forEach(i => $('#la-dial'+i).disabled=true);
      $('.la-foot span').textContent = ['Cá voi đã nghe thấy em!','Cá voi vẫy đuôi rồi!','Ba tiếng gọi, ba lần hồi âm!'][round];
      $('.la-sea').classList.add('la-hop'); api.burst($('.la-whale')); api.sfx('good');
      timer = setTimeout(() => {
        if(round===2) return api.win();
        round++; locked = false; $('.la-call').disabled=false;
        [0,1].forEach(i => $('#la-dial'+i).disabled=false);
        $('.la-sea').classList.remove('la-hop'); redraw(); play(goals[round]);
      },850);
    };
    redraw();
    return () => clearTimeout(timer);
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
      <div class="la-head"><strong>Bật cả 4 máy. Mỗi công tắc đảo trạng thái các máy ghi trên nút.</strong><b class="la-count"></b></div>
      <div class="la-room">
        <div class="la-terminals">${repeat(4,i=>`<div class="la-terminal" data-pc="${i}">${monitor()}<span></span></div>`)}</div>
        <div class="la-equation"><b>VÀ</b><span></span></div>
      </div>
      <div class="la-switches">${repeat(4,i=>`<button type="button" data-switch="${i}">${icon('<path d="M12 3v9m-5-6a8.4 8.4 0 1 0 10 0"/>')}<span>Máy ${i+1}${i<3?' + '+(i+2):''}</span></button>`)}</div>
      <div class="la-foot"><button type="button" class="secondary la-undo" aria-label="Xếp lại máy">${retry}</button><span role="status">Nhấn lại một nút để đảo ngược.</span><button type="button" class="secondary la-help">${light} Gợi ý</button></div>`);
    const puzzles = [[0,0,1,1],[0,1,0,1],[1,0,1,1]];
    let n=0, state=puzzles[0].slice(), locked=false, timer;
    const message = text => $('.la-foot span').textContent = text;
    function paint() {
      $('.la-count').textContent = 'Mạch '+(n+1)+'/3';
      state.forEach((v,i)=>{
        const pc = $('[data-pc="'+i+'"]');
        pc.classList.toggle('la-on',!!v);
        pc.lastElementChild.textContent = (i+1)+' · '+(v?'Đúng':'Sai');
      });
      $('.la-equation span').textContent = state.every(Boolean) ? 'Đúng! Cả 4 máy đều bật.' : 'Sai · '+state.filter(Boolean).length+'/4 máy đang bật';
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
          message('Còn '+state.filter(v=>!v).length+' máy đang tắt.');
          return;
        }
        locked=true; api.sfx('good'); api.burst($('.la-equation'));
        message('Đủ 4 máy! Phép VÀ cho kết quả Đúng.');
        timer = setTimeout(()=>{
          if(n===2) return api.win();
          state = puzzles[++n].slice(); locked=false;
          message('Mạch mới! Thử bật từ trái sang phải.'); paint();
        },1050);
      };
    });
    $('.la-undo').onclick = ()=>{ if(locked)return; state=puzzles[n].slice(); paint(); api.sfx('tap'); message('Về trạng thái ban đầu của mạch.'); };
    $('.la-help').onclick = ()=>{
      if(locked) return;
      const i=state.indexOf(0);
      const button = $('[data-switch="'+i+'"]');
      message('Thử nút “'+button.textContent.trim()+'” để bật máy '+(i+1)+'.');
      button.focus(); api.sfx('tap');
    };
    paint(); return () => clearTimeout(timer);
  };

  labs[3] = (root, api) => {
    const pattern = ['01100110','11111111','11111111','11111111','01111110','00111100','00011000','00000000'];
    const targets = [[2,3],[5,0],[7,2],[1,4],[4,6]];
    const $=shell(root,'pixels',`
      <div class="la-head"><strong>Thắp 5 đèn còn thiếu trên mặt dây chuyền imagiCharm.</strong><b class="la-count"></b></div>
      <div class="la-workbench">
       <div class="la-chip">
        <div class="la-matrix"><i></i>${repeat(8,x=>`<b data-x="${x}">${x}</b>`)}
        ${repeat(8,y=>`<b data-y="${y}">${y}</b>`+repeat(8,x=>`<button type="button" class="la-led" data-cell="${x}-${y}" aria-label="Cột ${x}, hàng ${y}"></button>`))}</div>
       </div>
       <div class="la-directions">
         <div class="la-target"><span>Cột <b></b></span><span>Hàng <b></b></span></div>
         <div class="la-collect" aria-hidden="true">${repeat(5,()=>'<i></i>')}</div>
         <p role="status">Đếm từ 0. Tìm cột ở mép trên, rồi dò xuống đúng hàng.</p>
         <button type="button" class="secondary la-guide">${light} Chỉ đường</button>
       </div>
      </div>`);
    let index=0, locked=false, timer;
    const tip = msg => $('.la-directions p').textContent=msg;
    const cell = (x,y) => $('[data-cell="'+x+'-'+y+'"]');
    function guide(active) {
      const [x,y]=targets[index];
      $('.la-matrix').querySelectorAll('.la-lit-guide').forEach(el=>el.classList.remove('la-lit-guide'));
      if(active) {
        $('[data-x="'+x+'"]').classList.add('la-lit-guide');
        $('[data-y="'+y+'"]').classList.add('la-lit-guide');
        for(let i=0;i<8;i++) {
          cell(x,i).classList.add('la-lit-guide');
          cell(i,y).classList.add('la-lit-guide');
        }
        cell(x,y).classList.add('la-beacon');
      }
    }
    function nextTarget() {
      const [x,y]=targets[index];
      $('.la-count').textContent = index+'/5 đèn';
      $('.la-target span:first-child b').textContent=x;
      $('.la-target span:last-child b').textContent=y;
    }
    $('.la-guide').onclick=()=>{ if(locked)return; guide(true); api.sfx('tap'); tip('Chạm vào ô ở giao điểm hai đường sáng nhé.'); };
    pattern.forEach((row,y)=>[...row].forEach((value,x)=>{
      const b=cell(x,y);
      const missing = targets.some(([u,v])=>x===u&&y===v);
      if(value==='1'&&!missing) b.classList.add('la-active-led');
      b.onclick=()=>{
        if(locked)return;
        const [tx,ty]=targets[index];
        if(x!==tx||y!==ty) {
          const direction = x!==tx ? (x<tx?'sang phải':'sang trái') : (y<ty?'xuống dưới':'lên trên');
          tip(`Em vừa chọn (${x}, ${y}). Dịch ${direction} ${Math.abs(x!==tx?x-tx:y-ty)} ô nhé.`);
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
          timer=setTimeout(()=>api.win(),1100);
        } else {
          tip('Đúng tọa độ! Tìm ô tiếp theo nhé.'); nextTarget();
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
      <div class="la-head"><strong>Lắc micro:bit 8 lần để đưa rô-bốt về đích.</strong><b class="la-count">0/8 bước</b></div>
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
          <p role="status">Nhấn Lắc hoặc phím cách. Mỗi lần cảm biến nhận chuyển động, số bước tăng 1.</p>
        </div>
      </div>
      <div class="la-keys">Nút A hiện trái tim · Nút B hiện số bước · Bảng đèn 5 × 5</div>`);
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
      steps++;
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
      getStatus((onBeat?'Đúng nhịp! ':'')+'Số bước tăng từ '+(steps-1)+' lên '+steps+'. '+(rhythm?'Trúng nhịp '+bonus+' lần.':''));
      if(steps===8) {
        stopBeat(); $('.la-shake').disabled=true; $('.la-tempo').disabled=true;
        getStatus('Về đích rồi! Cảm biến đã nhận đủ 8 lần lắc.'+(rhythm?' Trúng nhịp '+bonus+' lần.':''));
        api.burst($('.la-runner')); timer=setTimeout(()=>api.win(),1150);
      }
    };
    $('.la-pin-a').onclick=()=>{ if(steps===8)return; paint(heart); api.sfx('tap'); getStatus('Nút A hiện trái tim. Số bước vẫn là '+steps+'.'); };
    $('.la-pin-b').onclick=()=>{ if(steps===8)return; paint(ledDigits[steps]); api.sfx('tap'); getStatus('Nút B đọc biến số bước. Em đã đi '+steps+' bước.'); };
    $('.la-shake').onclick=shake;
    const handleKey = e => {
      if(e.code!=='Space'||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||!root.isConnected||!root.getClientRects().length) return;
      if (document.querySelector('dialog[open]') && !root.closest('dialog[open]'))return;
      if(e.target.closest('input,select,textarea,[contenteditable],button:not(.la-shake),a'))return;
      e.preventDefault(); if(!e.repeat)shake();
    };
    document.addEventListener('keydown',handleKey);
    $('.la-track').firstElementChild.classList.add('la-passed'); paint(ledDigits[0]);
    return () => { document.removeEventListener('keydown',handleKey); clearTimeout(timer); stopBeat(); };
  };
})();


