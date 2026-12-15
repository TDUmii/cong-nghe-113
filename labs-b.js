/* Tiny theatre, simulated AR and a panoramic zoo. All artwork is local SVG. */
(() => {
  'use strict';
  const labs = window.labs = window.labs || {};
  const repeat = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
  const svg = (width,height,body,extra='') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false" ${extra}>${body}</svg>`;
  const gradient = (id,a,b) => `<linearGradient id="lb-${id}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const star = (x,y,s,color='#fff4ad') => `<path transform="translate(${x} ${y}) scale(${s})" fill="${color}" d="M0-11Q2-1 9 0Q2 1 0 11Q-2 1-9 0Q-2-1 0-11"/>`;
  function scope(root,markup) {
    const div = document.createElement('div');
    div.className='lb-game';
    div.innerHTML = markup;
    root.replaceChildren(div);
    const timers = new Set();
    const later = (fn,ms) => {
      const t=setTimeout(()=>{timers.delete(t); if(root.contains(div)) fn()},ms);
      timers.add(t);
    };
    return {div, $: s=>div.querySelector(s), all:s=>[...div.querySelectorAll(s)], later, end:()=>timers.forEach(clearTimeout)};
  }
  const eyes = (x,y,spacing=26) => repeat(2,i=>`<g transform="translate(${x+spacing*i} ${y})"><ellipse rx="4.9" ry="6.5" fill="#322443"/><circle cx="-1.4" cy="-2.5" r="1.9" fill="white"/></g>`);
  const face = (x,y) => `<g transform="translate(${x} ${y})"><ellipse rx="5.5" ry="3.5" fill="#502a39"/><path d="M-7 5Q-4 10 0 4Q4 10 7 5M0 2V4" stroke="#502a39" fill="none" stroke-width="2.6" stroke-linecap="round"/></g>`;
  const panda = svg(180,175,`
    <g stroke="#502b3b" stroke-width="3.5" stroke-linejoin="round">
    <g class="lb-tail">
      <path d="M94 146C145 151 132 103 149 91C169 76 182 112 166 138Q147 168 94 156Z" fill="#ed612d"/>
      <path d="M142 102Q150 116 171 116M135 124Q146 137 161 137M119 142L132 157" stroke="#ffb856" stroke-width="10" fill="none"/>
    </g>
    <ellipse cx="65" cy="154" rx="18" ry="10" fill="#623342"/><ellipse cx="107" cy="154" rx="18" ry="10" fill="#623342"/>
    <path d="M52 127C43 102 61 91 85 92C117 90 126 120 117 142C107 160 49 151 52 127Z" fill="#eb5525"/>
    <ellipse cx="85" cy="130" rx="21" ry="18" fill="#ffe5af" stroke="none"/>
    <path d="M59 116C52 145 30 135 35 120Q40 106 52 105" fill="#7c3640"/>
    <g class="lb-paw"><path d="M114 119C124 136 151 98 135 94Q125 91 118 106" fill="#7c3640"/><ellipse cx="130" cy="103" rx="4.5" ry="4" fill="#ffa28e" stroke="none"/></g>
    <path d="M57 104L114 103L106 116L114 131L97 121L89 114L74 115Z" fill="#27c5bf"/>
    <path fill="#e95324" d="M35 53Q22 13 34 12Q45 9 64 26Q87 17 108 26Q132 7 139 14Q147 20 136 52Q153 66 146 83Q138 106 87 109Q33 110 24 86Q16 73 35 53Z"/>
    <path fill="#ffe9be" stroke="none" d="M38 42L34 22Q42 21 55 33ZM118 32Q125 24 135 22L131 43ZM24 73Q35 47 53 50Q67 52 74 72Q85 63 96 72Q105 43 127 51Q137 53 146 72Q145 106 85 107Q28 106 24 73Z"/>
    <path d="M61 58L46 85L66 78L74 69M108 58L124 85L105 78L96 69" fill="#c84c31" stroke="none"/>
    <path d="M53 44L63 41M108 41L119 44" stroke="#fff2cf" stroke-width="7" stroke-linecap="round"/>
    </g>${eyes(61,65,47)}${face(85,78)}
    <ellipse cx="40" cy="77" rx="7" ry="4" fill="#ffad8e"/><ellipse cx="130" cy="77" rx="7" ry="4" fill="#ffad8e"/>`);
  const stage = svg(460,284,`<defs>${gradient('back','#322a7a','#997ee6')}${gradient('light','#ffa392','#ac2042')}${gradient('floor','#ffcc7f','#ed8749')}</defs>
    <rect width="460" height="284" fill="url(#lb-back)"/>
    ${repeat(28,i=>star(10+(i*107)%445,20+(i*77)%170,[.36,.55,.8][i%3]))}
    <path d="M100 0L152 0L320 242L91 242ZM308 0H360L385 242H145Z" fill="#ffebbe" opacity=".18"/>
    <path d="M0 205H460V285H0" fill="url(#lb-floor)"/>
    ${repeat(13,i=>`<path d="M${38*i} 205L${(i-6)*63+227} 284" stroke="#ce6d40" stroke-width="2" opacity=".45"/>`)}
    <path d="M0 230H460M0 265H460" stroke="#dc7648" stroke-width="2" opacity=".45"/>
    <ellipse cx="230" cy="229" rx="115" ry="30" fill="#fff6be" opacity=".65"/>
    ${repeat(2,i=>`<g transform="${i?'translate(460 0) scale(-1 1)':''}">
      <path d="M0 0H117Q108 73 49 125L81 209Q39 230 0 220Z" fill="url(#lb-light)" stroke="#942454" stroke-width="5"/>
      <path d="M45-3Q37 89 28 122L45 216M82-8Q69 72 39 120L67 212" stroke="#b41f43" stroke-width="10" fill="none" opacity=".72"/>
      <path d="M0 115L54 120L52 134L0 129Z" fill="#ffcb4e"/><circle cx="52" cy="130" r="8" fill="#ffed88"/>
    </g>`)}
    <path d="M0 2Q120 65 230 9Q344 65 460 2" stroke="#ffd795" stroke-width="2.4" fill="none"/>
    ${repeat(12,i=>`<circle fill="#fffdb3" stroke="#ffb456" stroke-width="2" r="5.8" cx="${18+i*38}" cy="${8+25*Math.sin((i%6+.5)*Math.PI/6)}"/>`)}
    <ellipse cx="230" cy="233" rx="60" ry="10" fill="#68284d" opacity=".28"/>`,'preserveAspectRatio="none"');
  labs[5] = (root, api) => {
    const script = ['Khi bắt đầu','Nói “Xin chào!”','Chờ 1 giây','Nói “Tạm biệt!”'];
    const {div,$,all,later,end}=scope(root,`
      <div class="lb-guide">
        <p><strong>Máy đọc lệnh từ trên xuống.</strong> Lệnh <b>Chờ</b> giúp khán giả đọc kịp lời chào.</p>
        <p>Xếp 4 khối cho Gấu Đỏ chào → chờ 1 giây → tạm biệt.</p>
      </div>
      <div class="lb-play">
        <div class="lb-theatre">${stage}<div class="lb-actor">${panda}</div><span class="lb-bubble" hidden></span></div>
        <div class="lb-script"><div class="lb-stack"></div><div class="lb-run"><button class="secondary lb-rewind" type="button">Xếp lại</button><button class="primary lb-go" type="button">▶ Diễn thử</button></div></div>
      </div>
      <div class="lb-bank">${[3,2,0,1].map(i=>`<button type="button" class="lb-block lb-c${i}" data-code="${i}">${script[i]}</button>`).join('')}</div>
      <div class="lb-msg" role="status"></div>`);
    const stack=$('.lb-stack'), bubble=$('.lb-bubble'), actor=$('.lb-actor'), msg=$('.lb-msg'), go=$('.lb-go'), undo=$('.lb-rewind');
    const seq = [];
    let playing=false;
    function sync() {
      bubble.hidden=true;
      actor.classList.remove('lb-wave');
      stack.innerHTML=repeat(4,i=>`<div class="lb-row"><span>${i+1}</span>${i<seq.length?`<button type="button" class="lb-block lb-c${seq[i]}" data-index="${i}" aria-label="Bỏ lệnh ${script[seq[i]]}">${script[seq[i]]} <b>×</b></button>`:`<span class="lb-empty">${i===seq.length?'Chọn lệnh bên dưới':''}</span>`}</div>`);
      all('[data-code]').forEach(b=>b.disabled=seq.includes(+b.dataset.code));
      go.disabled=seq.length!==4;
      undo.disabled=!seq.length;
      if(!seq.length) msg.textContent='Chạm khối “Khi bắt đầu” để báo cho Gấu Đỏ biết lúc nào cần diễn.';
      else if(seq.length===4) msg.textContent='Bấm Diễn thử. Nhìn khối sáng lên và xem Gấu Đỏ làm gì nhé!';
      else if(seq.some((cmd,i)=>i!==cmd)) {
        const first=seq.findIndex((cmd,i)=>i!==cmd);
        msg.textContent=['Thiếu tín hiệu bắt đầu ở dòng 1.', 'Gấu Đỏ chưa nói “Xin chào!” ở dòng 2.', 'Hai lời nói nối nhau quá nhanh!'][first]+' Chạm khối đã xếp để lấy lại.';
      } else msg.textContent=['','Đã có tín hiệu bắt đầu. Gấu Đỏ sẽ nói gì trước?','Nếu nói tiếp ngay, lời chào sẽ biến mất. Thêm một khoảng chờ nhé!','Khán giả đã kịp đọc. Giờ Gấu Đỏ có thể tạm biệt rồi.'][seq.length];
    }
    div.addEventListener('click',e=>{
      const b=e.target.closest('button');
      if(!b || b.disabled || playing)return;
      if(b.hasAttribute('data-code'))seq.push(+b.dataset.code);
      else if(b.hasAttribute('data-index'))seq.splice(+b.dataset.index,1);
      else if(b===undo)seq.length=0;
      else return;
      sync();
      api.sfx('tap');
    });
    function play(i) {
      const rows=all('.lb-row');
      rows.forEach((r,n)=>r.classList.toggle('lb-hot',n===i));
      if(i===4){
        api.burst(actor);
        msg.textContent='Lệnh Chờ giữ lời chào thêm 1 giây trước khi Gấu Đỏ tạm biệt!';
        later(()=>api.win(),1100);
        return;
      }
      const cmd=seq[i];
      if(cmd!==i){
        api.sfx('bad');
        playing=false;
        all('button').forEach(b=>b.disabled=b.hasAttribute('data-code'));
        rows[i].classList.add('lb-fix');
        msg.textContent=['Bắt đầu bằng khối sự kiện màu xanh lá nhé!','Cho Gấu Đỏ nói “Xin chào!” trước nhé.','Chèn khoảng chờ vào giữa hai lời thoại nhé.','Đến lúc nói “Tạm biệt!” rồi.'][i]+' Chạm vào lệnh cần sửa.';
        return;
      }
      msg.textContent=['Mở màn!','Lệnh Nói làm lời chào hiện ra.','Đang chờ 1 giây nên lời chào vẫn còn.','Hết thời gian chờ, Gấu Đỏ đổi lời thoại.'][cmd];
      if(cmd===0)api.sfx('tap');
      else if(cmd===2)actor.classList.remove('lb-wave');
      else{
        actor.classList.add('lb-wave');
        bubble.textContent=cmd===1?'Xin chào!':'Tạm biệt!';
        bubble.hidden=false;
        api.tone(cmd===1?660:523,.16,.15);
        later(()=>api.tone(cmd===1?831:392,.18,.14),130);
      }
      later(()=>play(i+1),[370,420,1000,800][cmd]);
    }
    go.onclick=()=>{
      if(playing || seq.length<4)return;
      playing=true;
      bubble.hidden=true;
      all('button').forEach(b=>b.disabled=true);
      all('.lb-fix').forEach(r=>r.classList.remove('lb-fix'));
      play(0);
    };
    sync();
    return end;
  };


  const cloud = (x,y,s) => `<path transform="translate(${x} ${y}) scale(${s})" fill="#fffef1" d="M0 0C-7-12 6-20 16-18C11-41 50-50 56-25C64-36 81-28 79-15Q98-18 99 0Z"/>`;
  const potted = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0Q-42-11-39-44Q-5-47 0 0M0 0Q-20-62 6-72Q28-50 0 0M0 0Q10-49 37-37Q35-10 0 0" fill="#22af89"/>
    <path d="M-24-32L0-2L25-27M0-2L5-55" fill="none" stroke="#177766" stroke-width="4"/>
    <path d="M-26 0H26L21 37Q0 43-21 37Z" fill="#ec6e43"/><rect x="-29" y="-5" width="58" height="11" rx="4" fill="#ffac67"/><path d="M-23 15L-12 24L0 15L12 24L22 15" stroke="#ffe5ac" stroke-width="4" fill="none"/></g>`;
  const room = svg(900,326,`
    <defs>${gradient('wall','#ffe3ab','#ffcc95')}${gradient('window','#52baf7','#cbf7ff')}${gradient('wood','#efa56c','#ffd893')}</defs>
    <rect width="900" height="326" fill="url(#lb-wall)"/>
    ${repeat(22,i=>`<path d="M${i*42} 0V234" stroke="#fff1c8" stroke-width="17" opacity=".36"/>`)}
    <path d="M0 216H900V245H0Z" fill="#a56653"/><path d="M0 216H900" stroke="#c78659" stroke-width="9"/>
    <rect y="236" width="900" height="92" fill="url(#lb-wood)"/>
    ${repeat(18,i=>`<path d="M${i*55} 236L${(i-8)*95+445} 326" stroke="#d18a58" stroke-width="2"/>`)}
    <path d="M0 264H900M0 302H900" stroke="#d18a58" stroke-width="2"/>
    <g transform="translate(288 15)">
      <rect width="322" height="157" rx="11" fill="url(#lb-window)" stroke="#b46f52" stroke-width="12"/>
      ${cloud(7,66,1.1)}${cloud(140,43,.7)}${cloud(242,73,.65)}
      <path d="M0 110Q65 52 155 117Q225 60 322 98V155H0" fill="#78cf93"/>
      <path d="M0 130Q83 99 145 135Q229 107 322 121V155H0" fill="#3eb595"/>
      <path d="M0 76H322M110 0V157M217 0V157" stroke="#fff3c8" stroke-width="8"/>
      <path d="M15 147L115 0H168L61 147M90 149L195 0H216L110 149" fill="#fff" opacity=".2"/>
      <rect width="322" height="157" rx="7" fill="none" stroke="#fff7d4" stroke-width="7"/>
      <path d="M-15 161H337" stroke="#de8553" stroke-linecap="round" stroke-width="13"/>
    </g>
    <path d="M246 0H359Q338 60 289 95L315 164Q277 183 242 166Z M653 0H542Q562 60 611 95L584 164Q621 180 659 167Z" fill="#16a6a4"/>
    <path d="M274 0L262 91L275 165M311 0L275 87L295 167M628 0L639 95L624 165M586 0L625 88L604 167" stroke="#3ad8b8" stroke-width="11" fill="none"/>
    <path d="M240 88L289 95M609 95L658 88" stroke="#ffc549" stroke-width="12"/>
    <g transform="translate(35 85)">
      <rect width="170" height="173" rx="8" fill="#9b5d4d"/><path d="M8 5H161V167H8Z" fill="#784451"/>
      ${repeat(15,i=>`<rect rx="3" x="${13+i%5*28+(i%3)*2}" y="${(i%3)*5+10+Math.floor(i/5)*54}" width="22" height="${41-(i%3)*5}" fill="${['#ee754f','#5da6c4','#ffbc4a','#e7ecc6','#88c98f','#cd6996','#6687ba'][i%7]}"/>`)}
      <path d="M0 3H170M0 53H170M0 107H170M0 161H170" stroke="#e29e69" stroke-width="9"/>
    </g>
    ${potted(112,48,.9)}
    <g transform="translate(737 94)"><rect x="-57" y="-50" width="118" height="90" rx="6" fill="#ec8356"/><rect x="-50" y="-43" width="104" height="75" fill="#fff6d5"/><circle cx="-20" cy="-17" r="14" fill="#ffc12b"/><path d="M-46 28L-6-14L11 5L27-11L50 28Z" fill="#5cc1b7"/></g>
    <path d="M661 165H819V255H661Z" fill="#b66b58"/><path d="M665 170H814V208H665ZM665 213H814V249H665Z" fill="#e9985f"/>
    <path d="M727 187H752M727 229H752" stroke="#ffde8e" stroke-width="8" stroke-linecap="round"/>
    <rect x="649" y="158" width="183" height="12" rx="5" fill="#7e4653"/>
    ${potted(835,189,1.9)}
    <ellipse cx="446" cy="283" rx="223" ry="36" fill="#318fb3"/><ellipse cx="446" cy="282" rx="210" ry="29" fill="none" stroke="#6de1d4" stroke-width="5" stroke-dasharray="13 7"/>
    <path d="M347 202L339 269M553 202L562 269" stroke="#9a5350" stroke-width="18"/>
    <rect x="301" y="197" width="297" height="19" rx="8" fill="#9f5547"/><rect x="296" y="188" width="307" height="18" rx="7" fill="#ffba6b"/>
    ${potted(340,162,.7)}<rect x="487" y="177" width="83" height="12" rx="3" fill="#f46055"/><rect x="476" y="166" width="85" height="11" rx="3" fill="#784e93"/>
    <path d="M393 275l40-10 18 14-40 10z" fill="#ffe792"/><path d="M393 275v25l18 13v-24z" fill="#ed7043"/><path d="M411 289v24l40-10v-24z" fill="#fcab48"/>
  `,'preserveAspectRatio="xMidYMid slice"');
  const spirit = i=>svg(100,104,`
    <path d="M18 55C13 2 88 1 83 56Q107 34 95 63Q88 73 84 72L91 90Q87 101 72 90Q62 78 52 94Q43 104 32 92Q25 85 18 92Q4 99 9 81L14 69Q-3 64 4 49Q10 43 18 55Z" fill="${['#b9fffa','#ffdcf4','#fff4b6','#e0daff','#97ffd4'][i]}" stroke="#434482" stroke-width="3.5"/>
    <path d="M25 48Q27 17 57 21" stroke="white" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${eyes(37,51,26)}<path d="M43 60Q50 62 57 60Q55 76 45 66Z" fill="#db4165" stroke="#43264b" stroke-width="2"/>
    <ellipse cx="26" cy="61" rx="6" ry="3.7" fill="#ff94ad"/><ellipse cx="73" cy="61" rx="6" ry="3.7" fill="#ff94ad"/>
    ${star(83,15,.95,'#fff27d')}${star(11,27,.66,'#fff')}
  `);
  labs[6] = (root,api)=>{
    const {div,$,all,later,end}=scope(root,`
      <div class="lb-guide">
        <p><strong>AR thêm hình ảo vào cảnh thật.</strong> Ở đây, tranh căn phòng thay cho hình từ camera.</p>
        <p>Bật AR để xem có gì mới, rồi chạm vào 5 bạn ma.</p>
      </div>
      <div class="lb-camera">
        ${room}
        <div class="lb-scan"></div>
        <div class="lb-layer" hidden></div>
        <span class="lb-count" aria-live="polite"></span>
        <button type="button" class="lb-toggle" aria-pressed="false"><span></span> <b>Bật AR</b></button>
      </div>
      <div class="lb-msg" role="status">Nhìn chiếc bàn và cửa sổ nhé. Khi bật AR, chúng có còn ở đó không?</div>`);
    const toggle=$('.lb-toggle'), layer=$('.lb-layer'), msg=$('.lb-msg'), count=$('.lb-count'), camera=$('.lb-camera');
    let caught=0,total=0;
    const score=()=>count.textContent=`Đã tìm ${caught}/5  ·  ${total} điểm`;
    const spots=[[17,41],[48,69],[78,47],[27,71],[58,31]].sort(()=>Math.random()-.5);
    function spawn(i){
      const b=document.createElement('button');
      b.type='button';
      b.className='lb-spirit';
      b.innerHTML=spirit(i);
      b.style.cssText=`left:${spots[i][0]}%;top:${spots[i][1]}%;--lb-lag:-${.37*i}s`;
      b.setAttribute('aria-label',`Chạm bạn ma ${i+1}`);
      layer.append(b);
      b.onclick=()=>{
        if(b.disabled || layer.hidden)return;
        b.disabled=true;
        const earned=1+Math.floor(Math.random()*3);
        caught++;
        total+=earned;
        score();
        api.sfx('good');
        api.burst(b);
        b.classList.add('lb-gone');
        const plus=document.createElement('b');
        plus.className='lb-plus';
        plus.style.left=b.style.left;
        plus.style.top=b.style.top;
        plus.textContent='+'+earned;
        layer.append(plus);
        later(()=>{b.remove(); plus.remove()},800);
        msg.textContent=`Bạn ma ẩn đi. Máy chọn ngẫu nhiên ${earned} điểm trong khoảng 1–3. Tổng điểm ${total-earned} + ${earned} = ${total}.`;
        if(caught<3)spawn(caught+2);
        if(caught===5){
          toggle.disabled=true;
          msg.textContent=`Đủ 5 bạn! ${total-earned} + ${earned} = ${total} điểm. Các bạn ma biến mất, căn phòng vẫn còn!`;
          later(()=>api.win(),1450);
        }
      };
    }
    toggle.onclick=()=>{
      api.sfx('tap');
      layer.hidden=!layer.hidden;
      toggle.setAttribute('aria-pressed',String(!layer.hidden));
      toggle.querySelector('b').textContent=layer.hidden?'Bật AR':'Tắt AR';
      camera.classList.toggle('lb-scanning',!layer.hidden);
      msg.textContent=layer.hidden?'Tắt AR thì chỉ còn căn phòng. Bật lại để các bạn ma xuất hiện nhé!':'Bàn và cửa sổ vẫn còn! Chạm một bạn ma để nhận ngẫu nhiên 1, 2 hoặc 3 điểm.';
    };
    layer.addEventListener('click',e=>{
      if(e.target===layer) msg.textContent='Chưa chạm bạn ma nào nên điểm vẫn giữ nguyên. Thử lại nhé!';
    });
    for(let i=0;i<3;i++)spawn(i);
    score();
    return end;
  };


  const hippo = svg(180,175,`<g stroke="#373659" stroke-width="3.7" stroke-linejoin="round">
    <path d="M42 110Q28 159 57 158H129Q153 154 139 108" fill="#857bc5"/>
    <path d="M41 52Q12 44 28 25Q44 12 57 39Q90 29 121 38Q138 12 151 27Q167 44 140 52Q160 74 145 112Q135 146 90 143Q28 144 29 98Q26 76 41 52Z" fill="#9b91db"/>
    <path d="M61 70Q24 65 20 96Q13 137 66 136L111 136Q170 142 161 93Q155 64 123 69Z" fill="#d3b2ed"/>
    <path d="M56 119L57 137Q62 146 72 137V121M108 121L109 138Q116 146 124 137V118" fill="ivory"/>
    <path d="M45 109Q89 137 135 109" stroke-linecap="round" fill="none"/>
    </g>
    <ellipse cx="52" cy="94" rx="8" ry="6" fill="#724c8f"/><ellipse cx="125" cy="94" rx="8" ry="6" fill="#724c8f"/>
    ${eyes(60,59,58)}
    <path d="M12 147Q47 138 69 146T123 146T172 147L148 167H34Z" fill="#44d3db"/><path d="M13 148Q47 139 69 147T123 147T172 148" fill="none" stroke="white" stroke-width="5" stroke-linecap="round"/>
    <path d="M8 137Q0 109 18 134M163 129Q177 97 176 120" fill="#a9f8ff"/>`);
  const lion = svg(180,175,`
    <g stroke="#6c3335" stroke-width="3.2" stroke-linejoin="round">
      <path d="M106 151Q161 171 157 121" stroke-width="5" fill="none"/><path d="M158 128Q143 114 163 100Q175 124 158 128Z" fill="#ad4735"/>
      <ellipse cx="90" cy="126" rx="42" ry="37" fill="#ef9c36"/><ellipse cx="91" cy="132" rx="20" ry="27" fill="#fff2c3" stroke="none"/>
      <path fill="#ffbe50" d="M60 124V143Q34 151 52 163H76L79 128M119 124V143Q146 151 127 163H103L101 128"/>
      <path d="M35 84Q5 65 35 43Q26 15 58 17Q67-2 90 13Q113-2 125 17Q154 14 144 43Q174 65 147 83Q161 116 129 111Q120 139 90 122Q58 137 50 111Q16 113 35 84Z" fill="#c9522b"/>
      <path d="M54 44Q38 23 53 23Q66 17 72 37Q91 29 109 37Q118 15 132 25Q145 36 128 46Q153 102 89 108Q26 105 54 44Z" fill="#ffbf4e"/>
      <path d="M78 38L90 49L99 36L93 28Z" fill="#cc5128" stroke="none"/>
    </g>
    <ellipse cx="90" cy="86" rx="25" ry="16" fill="#fff2c3"/>${eyes(69,65,42)}${face(90,79)}
    <path d="M50 76L60 79M54 84L63 85M120 79L130 76M117 85L126 84" stroke="#b55d35" stroke-width="3" stroke-linecap="round"/>`);
  const tree = (x,y,s,c='#198977') => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-12 0Q-10-43-54-75L-51-83L-8-55L-12-106H3L7-62L43-90L48-83Q9-41 16 0" fill="#8e5541"/>
    <path d="M-61-68Q-97-67-79-96Q-79-111-53-109Q-47-142-16-135Q9-162 36-128Q68-134 70-107Q98-90 78-74Q64-61 42-74Q10-73-5-91Q-24-63-61-68" fill="${c}"/>
    <path d="M-78-97Q-72-113-51-108Q-45-142-17-135Q9-162 36-128Q66-134 70-108Q34-121 24-100Q2-126-25-105Q-58-106-63-92Z" fill="#bded62" opacity=".58"/>
    <g fill="#ffbd48"><circle cx="-40" cy="-90" r="5"/><circle cx="36" cy="-110" r="6"/><circle cx="59" cy="-97" r="4"/></g>
  </g>`;
  const grass=(x,y,s,color)=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${color}" d="M-28 4Q-28-14-10-2Q-31-34-8-24Q0-18 1-12Q4-53 19-37Q24-24 12-12Q44-36 31-11Q21 3 12 4Z"/>`;
  const panorama = svg(2400,310,`
    <defs>${gradient('hills','#56c6b0','#9fdf78')}${gradient('grass','#ccef71','#76c363')}${gradient('water','#5be4e0','#1796ba')}</defs>
    <path d="M0 162Q54 73 178 120Q294 14 429 121Q519 32 652 125Q768 41 942 132Q1119 14 1214 125Q1348 68 1486 144Q1552 51 1750 128Q1932 12 2044 123Q2245 42 2400 141V310H0" fill="#64bebb"/>
    <path d="M0 168Q210 100 336 158Q566 101 754 151Q862 103 1052 149Q1194 108 1341 144Q1582 89 1742 158Q1911 81 2120 147Q2238 98 2400 156V301H0" fill="url(#lb-hills)"/>
    <path d="M0 178Q149 140 289 170T665 165T1014 174T1365 167T1826 173T2244 168L2400 180V310H0" fill="url(#lb-grass)"/>
    ${repeat(32,i=>grass(i*78,170+(i*31%17),.55+i%4*.15,['#289b66','#54b751','#36985b'][i%3]))}
    <path d="M0 194Q250 178 572 188Q695 192 613 216Q829 239 658 278Q485 317 0 301Z" fill="url(#lb-water)"/>
    ${repeat(21,i=>`<path d="M${(i*131)%590+33} ${(i*37)%84+200}h${18+i%6*8}" stroke="#bdfff8" opacity=".72" stroke-width="3" stroke-linecap="round"/>`)}
    <path d="M720 234Q782 163 953 177Q1155 157 1353 182Q1634 152 1699 231Q1659 285 1395 289Q1156 312 847 279Z" fill="#f8cc71"/>
    <path d="M793 221Q866 195 954 202Q1066 175 1187 199T1451 198Q1572 183 1630 219Q1559 265 1362 268Q1081 284 914 261Z" fill="#ffe299"/>
    ${tree(136,201,1.65)}${tree(644,182,1.1)}${tree(828,200,1.19)}${tree(988,183,.93,'#719934')}${tree(1481,195,1.27,'#84a12e')}${tree(1608,218,1.5)}
    ${repeat(14,i=>`<g transform="translate(${i<7?1700+i*23:2165+(i-7)*28} 226) rotate(${(i%3-1)*6})">
      <path d="M0 0V-252" stroke="${i%2?'#387e53':'#439c5b'}" stroke-width="14"/>
      <path d="M0 0V-252" stroke="#a5da5f" stroke-width="15" stroke-dasharray="4 39"/>
      ${repeat(3,k=>grass(0,-49-k*76+(i%3)*13,.9,'#26815a'))}</g>`)}
    <path d="M1731 246Q1998 183 2252 241Q2199 292 1985 286Q1712 284 1731 246Z" fill="#c0e455"/>
    ${repeat(63,i=>grass(i*39,300+(i*15%29),.72+i%4*.25,['#128a69','#5bbe53','#287a5d','#58bd62'][i%4]))}
    ${repeat(36,i=>`<g transform="translate(${i*68+31} ${275+i*13%31})"><path d="M0 0V17" stroke="#348961" stroke-width="3"/><path d="M0 0Q-14 3-9-6Q-14-16-4-13Q2-22 6-12Q17-10 9-4Q9 5 0 0" fill="${['#fff9cc','#fa8282','#ffce4f'][i%3]}"/><circle cy="-7" r="3.8" fill="#ff922a"/></g>`)}
  `,'preserveAspectRatio="none"');
  labs[7] = (root,api)=>{
    const friends=[['Hà Mã','Hồ xanh','Ùm! Chào bạn nhé!',294,hippo],['Sư Tử','Đồng cỏ','Gừ gừ! Xin chào!',392,lion],['Gấu Đỏ','Rừng tre','Chào bạn, lại gặp rồi!',523,panda]];
    const {div,$,all,later,end}=scope(root,`
      <div class="lb-guide">
        <p><strong>Trong VR, máy tính tạo ra cả thế giới.</strong> Em sẽ thử nhìn quanh sở thú mô phỏng trên màn hình.</p>
        <p>Kéo cảnh hoặc bấm ◀ ▶ để tìm và chạm vào 3 bạn thú.</p>
      </div>
      <div class="lb-zoo" tabindex="0" aria-label="Sở thú ảo. Dùng phím mũi tên trái và phải để đổi cảnh.">
        <div class="lb-skies">${svg(1540,310,`<circle cx="280" cy="49" r="33" fill="#fff7ad"/>${repeat(9,i=>cloud(15+i*173,38+(i*57)%66,.7+(i%4)*.27))}`,'preserveAspectRatio="none"')}</div>
        <div class="lb-world">${panorama}
          ${friends.map(([name,,,,art],i)=>`<button class="lb-animal" aria-label="Chào ${name}" data-id="${i}" style="left:${(i+.5)*100/3}%" type="button">${art}<span hidden></span></button>`).join('')}
        </div>
        <button class="lb-arrow lb-left" type="button" aria-label="Nhìn sang trái">‹</button>
        <button class="lb-arrow lb-right" type="button" aria-label="Nhìn sang phải">›</button>
        <div class="lb-tabs">${friends.map(([name,place],i)=>`<button type="button" data-dest="${i}">${place}</button>`).join('')}</div>
      </div>
      <div class="lb-msg" role="status"></div>`);
    const zoo=$('.lb-zoo'), world=$('.lb-world'), sky=$('.lb-skies'), msg=$('.lb-msg'), visited=new Set();
    const cards=all('.lb-animal'), tabs=all('[data-dest]');
    let at=1, drag=null, suppressed=false, finished=false;
    function position(p){
      world.style.transform=`translate3d(${-p*100/3}%,0,0)`;
      sky.style.transform=`translate3d(${-p*19}%,0,0)`;
    }
    function travel(i,sound=true){
      if(finished)return;
      at=Math.max(0,Math.min(2,i));
      position(at);
      cards.forEach((b,j)=>{b.tabIndex=j===at?0:-1;b.setAttribute('aria-hidden',String(j!==at))});
      tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===at)));
      $('.lb-left').disabled=at===0;
      $('.lb-right').disabled=at===2;
      if(sound)api.sfx('tap');
      msg.textContent=visited.has(at)?`Đã chào ${visited.size}/3 bạn. Chọn nơi chưa có dấu tích để tìm bạn mới!`:sound?`Góc nhìn đã đổi sang ${friends[at][1]}. Chạm vào ${friends[at][0]} để bạn ấy chào em!`:'Sư Tử đang đợi em chạm vào. Lần chạm đó là sự kiện để bạn ấy nói “Xin chào!”';
    }
    $('.lb-left').onclick=()=>travel(at-1);
    $('.lb-right').onclick=()=>travel(at+1);
    tabs.forEach((b,i)=>b.onclick=()=>travel(i));
    zoo.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault(); travel(at+(e.key==='ArrowLeft'?-1:1));cards[at].focus({preventScroll:true});
      }
    });
    zoo.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0||e.target.closest('.lb-arrow,.lb-tabs')||finished)return;
      suppressed=false;
      drag={id:e.pointerId,x:e.clientX,dx:0};
    });
    zoo.addEventListener('pointermove',e=>{
      if(!drag||drag.id!==e.pointerId)return;
      drag.dx=e.clientX-drag.x;
      if(Math.abs(drag.dx)<7&&!suppressed)return;
      suppressed=true;
      zoo.setPointerCapture(e.pointerId);
      zoo.classList.add('lb-drag');
      position(Math.max(0,Math.min(2,at-drag.dx/zoo.clientWidth)));
    });
    function release(e) {
      if(!drag||drag.id!==e.pointerId)return;
      const dx=drag.dx;
      drag=null;
      zoo.classList.remove('lb-drag');
      if(suppressed)travel(at-(Math.abs(dx)>Math.min(50,zoo.clientWidth*.12)?Math.sign(dx):0));
      later(()=>{if(!drag)suppressed=false},150);
    }
    zoo.addEventListener('pointerup',release);
    zoo.addEventListener('lostpointercapture',release);
    zoo.addEventListener('pointercancel',release);
    zoo.addEventListener('pointerleave',e=>{if(!suppressed)release(e)});
    cards.forEach((b,i)=>b.onclick=()=>{
      if(suppressed||at!==i||finished)return;
      const [name,,greeting,hz]=friends[i];
      if(!visited.has(i)){
        api.burst(b);visited.add(i);
        tabs[i].textContent='✓ '+friends[i][1];
      }
      const speech=b.querySelector('span');
      speech.hidden=false;
      speech.textContent=greeting;
      b.classList.remove('lb-jump');
      void b.offsetWidth;
      b.classList.add('lb-jump');
      [1,1.5,1.2].forEach((v,n)=>later(()=>api.tone(hz*v,.15,.15),n*120));
      msg.textContent=`Em chạm vào ${name} → lời chào hiện ra! Đã gặp ${visited.size}/3 bạn. Thử đổi góc nhìn nhé.`;
      if(visited.size===3){
        finished=true;
        msg.textContent='Đủ 3 bạn rồi! Mỗi lần em chạm là một sự kiện để con vật nói lời chào.';
        later(()=>api.win(),1600);
      }
    });
    travel(1,false);
    return end;
  };
})();



