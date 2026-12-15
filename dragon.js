/* The three programming challenges at the island's final gate. */
(() => {
  'use strict';
  const chapters = [
    {
      title: 'Chuẩn bị',
      purpose: 'Mây cần 3 điểm để về nhà.',
      task: 'Lúc đầu có 0 điểm. Cả 4 máy đều tắt.',
      explain: ['Hộp điểm sẽ ghi số 0 khi bắt đầu.', 'Lá cờ báo cho Mây biết lúc nào bắt đầu.', 'Lúc đầu, cả 4 máy đều tắt.'],
      indent: [0, 0, 0],
      pieces: [['Đặt [điểm] là [0]', 'var'], ['Khi bắt đầu', 'event'], ['Tắt [4 máy]', 'var']],
      solutions: [[1, 0, 2], [1, 2, 0]],
      clues: ['Chọn lá cờ xanh để bắt đầu.', 'Chọn một trong hai khối hồng.', 'Chạm khối còn lại.'],
      finish: 'Đúng rồi! Biến điểm đã lưu số 0. Giờ hãy giúp Mây bật cả 4 máy.'
    },
    {
      title: 'Đánh thức 4 máy',
      purpose: 'Lặp là làm lại một việc.',
      task: 'Mỗi lượt bật 1 máy.',
      explain: ['Bật máy để màn hình sáng lên.', 'Các lệnh bên trong vòng lặp sẽ chạy 4 lần.', 'Mỗi lượt Mây sẽ đến một máy mới.', 'Mây chỉ bật máy khi đã chạm vào máy.'],
      indent: [0, 1, 1, 2],
      pieces: [['Bật [máy]', 'var'], ['Lặp lại [4] lần', 'loop'], ['Đi tới máy kế bên', 'move'], ['Nếu chạm máy', 'loop']],
      solutions: [[1, 2, 3, 0]],
      clues: ['4 máy, vậy ta chọn Lặp lại 4 lần.', 'Ở mỗi lượt, rồng phải đến bên máy trước.', 'Dùng điều kiện để kiểm tra rồng đã chạm máy chưa.', 'Khi chạm máy, hãy đổi biến máy đang bật thành Đúng.'],
      finish: 'Mỗi lượt bật 1 máy. Sau 4 lượt, cả 4 máy đã sáng!'
    },
    {
      title: 'Mở cổng sao',
      purpose: 'Bật đủ 4 máy mới lấy được điểm.',
      task: 'Đủ 3 điểm thì mở cổng.',
      explain: ['Cổng sẽ mở sau khi Mây kiểm tra đủ 3 điểm.', 'Mỗi lần cộng 1 điểm, một viên ngọc sẽ sáng.', 'Cả 4 máy phải cùng sáng thì Mây mới được cộng điểm.', 'So sánh điểm với 3 để biết đã mở cổng được chưa.', 'Lặp 3 lần để thắp sáng từng viên ngọc.'],
      indent: [0, 1, 2, 0, 1],
      pieces: [['Mở cổng', 'look'], ['Thêm [1 điểm]', 'var'], ['Nếu [4 máy] đều bật', 'loop'], ['Nếu đủ [3 điểm]', 'loop'], ['Lặp lại [3] lần', 'loop']],
      solutions: [[2, 4, 1, 3, 0]],
      clues: ['Kiểm tra trước xem cả 4 máy có cùng bật không. Đây là phép VÀ.', 'Cần cộng điểm 3 lần. Đặt vòng lặp trước phép cộng.', 'Bên trong vòng lặp, mỗi lượt chỉ cộng 1 điểm.', 'Ra khỏi vòng lặp, hãy so sánh điểm với 3.', 'Đã đủ năng lượng! Dùng lệnh mở cổng.'],
      finish: 'Đủ 4 máy và 3 điểm. Cổng mở, Mây được về nhà rồi!'
    }
  ];

  const glyphs = {
    event: '<path d="M5 21V4q4-3 7 0t7 0v10q-4 3-7 0t-7 0"/>',
    var: '<path d="m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10"/>',
    loop: '<path d="M3 11V9q0-4 4-4h13m-4-4 4 4-4 4m5 4v2q0 4-4 4H4m4 4-4-4 4-4"/>',
    move: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
    look: '<path d="M4 21V10a8 8 0 0 1 16 0v11H4zm5 0V10a4 4 0 0 1 8 0v11"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    plus: '<path d="M5 12h14M12 5v14"/>',
    tick: '<path d="m4 13 5 5L20 6"/>',
    bulb: '<path d="M8 16c0-3-3-3-3-8a7 7 0 0 1 14 0c0 5-3 5-3 8zm1 4h6m-4 3h2"/>',
    redo: '<path d="M4 10a8.2 8.2 0 1 1 1 7M4 4v6h6"/>',
    play: '<path fill="currentColor" d="M6 4q0-2 2-1l13 8q1 1 0 2L8 21q-2 1-2-1Z"/>',
    fast: '<path d="m4 5 7 7-7 7m9-14 7 7-7 7"/>',
    crystal: '<path fill="#ffe285" stroke="#ed9c32" d="m12 1 9 11-9 11-9-11z"/><path d="m12 4-5 8h5z" fill="white" stroke="none"/>'
  };
  const icon = name => '<svg class="dr-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + glyphs[name] + '</svg>';

  function landscape() {
    const stars = Array.from({length: 54}, (_, i) => {
      const x = (i * 181 + 45) % 997, y = (i * 29 + 8) % 95;
      return i % 5 === 0
        ? '<path class="dr-glimmer" style="animation-delay:-' + i / 6 + 's" transform="translate(' + x + ' ' + y + ')" d="M0-5 1-1 4 0 1 1 0 5-1 1-4 0-1-1Z" fill="#fff6bd"/>'
        : '<circle cx="' + x + '" cy="' + y + '" r="' + (i % 3 + 1) / 2 + '" fill="#cfedff" opacity=".86"/>';
    }).join('');
    return `<svg class="dr-sky" viewBox="0 0 1000 180" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="dr-dusk" x2="0" y2="1"><stop stop-color="#242f72"/><stop offset=".45" stop-color="#6257b7"/><stop offset=".79" stop-color="#f79eaf"/><stop offset="1" stop-color="#fcd6ac"/></linearGradient>
        <linearGradient id="dr-bridge" x2="0" y2="1"><stop stop-color="#755d9b"/><stop offset="1" stop-color="#433a71"/></linearGradient>
        <pattern id="dr-wall" width="112" height="32" patternUnits="userSpaceOnUse" y="154"><path d="M0 0h112M0 16h112M16 0v16m54-16v16M42 16v16m56-16v16" stroke="#342e57" stroke-width="3" opacity=".7"/><path d="M20 3h42m15 0h20M48 19h36" stroke="#8a77b8" stroke-width="2" stroke-linecap="round"/></pattern>
        <g id="dr-fir"><path d="m0 0-6 17 3-1-7 13 4-1-8 13h28L6 28l4 1-7-13 3 1Z"/></g>
        <g id="dr-lamp"><path d="M0 0v29" stroke="#17294f" stroke-width="2"/><path d="M0 21 8 29 6 42 0 48-6 42-8 29Z" fill="#ed9d50" stroke="#312959" stroke-width="2"/><path d="m0 26 5 6-2 9-3 3-3-3-2-9Z" fill="#fff7a7"/></g>
      </defs>
      <path fill="url(#dr-dusk)" d="M0 0h1000v180H0z"/>
      ${stars}
      <path d="M0 84q36-19 74-8 29-24 63-2 33-2 57 12H0ZM381 78q12-7 29-5 27-17 52-3 34-1 48 8Zm236-23q35-18 61-8 31-21 62-5 36 1 54 13Z" fill="#ffceeb" opacity=".31"/>
      <path d="m0 112 110-26 73 19 104-39 55 24 54-12 43 16 121-44 97 42 34-11 102 19 71-40 136 47v58H0Z" fill="#7658a3"/>
      <path d="m0 95 148 13 131-23 91 23 117-14 68 11 157-23 68 13 81-7 139 6v67H0Z" fill="#4d4989"/>
      <g fill="#464587">
        <path d="M437 103V63h15v40zm27 0V44h18v59zm26 0V68h14v35zM434 63l10-25 11 25zm26-19 13-30 13 30zm27 24 10-21 10 21zM445 74h54v29h-54Z"/>
        <path d="M473 16V6l17 3-17 4" stroke="#4e437e" stroke-width="2"/>
      </g>
      <path d="M443 70v6m30-24v8m0 8v6m24 1v5m-29 4v5m11-5v5" stroke="#ffcd8c" stroke-width="3" stroke-linecap="round"/>
      <g fill="#393d78">${Array.from({length: 44}, (_, i) => '<use href="#dr-fir" x="' + (i * 23 + 6) + '" y="' + (83 + (i * 17) % 28) + '"/>').join('')}</g>
      <path d="M0 123q27-43 65-11 27-20 49-1 19-13 43 8 37-7 72 6 35-16 56-9 67-17 128 3 25-6 49 3 58-16 100 0 41-15 107 1 54-8 77 0 39-33 88-11 37-10 56 5 32-30 49-21 32-41 61-17v75H0Z" fill="#26345f"/>
      <path d="m0 130 12-28 3 18 19-24-3 22 30-10-15 22H0Zm1000 0V90l-17 28-4-24-12 20-26-3 10 19Z" fill="#177582"/>
      <path d="M0 140h1000v40H0Z" fill="url(#dr-bridge)"/>
      <path d="M0 154h1000v26H0Z" fill="url(#dr-wall)"/>
      <path d="M0 133h1000v16H0Z" fill="#a491cf"/>
      <path d="M0 133h1000M0 148h1000" stroke="#c8beed" stroke-width="3"/>
      <path d="M0 152h1000" stroke="#332f60" stroke-width="4"/>
      <path d="${Array.from({length: 16}, (_, i) => 'M' + (20 + i * 65) + ' 134l' + (i - 7) * 1.1 + ' 13').join('')}" stroke="#7065a6" stroke-width="2.5"/>
      <use href="#dr-lamp" x="28" y="-5"/><use href="#dr-lamp" x="59" y="-16"/><use href="#dr-lamp" x="961" y="-12"/><use href="#dr-lamp" x="989" y="3"/>
    </svg>`;
  }
  function scene(api, chapter) {
    return `<div class="dr-world">
      ${landscape()}
      <div class="dr-score">${icon(chapter === 1 ? 'loop' : 'crystal')}<span>${chapter === 1 ? 'Máy bật' : 'Điểm'}</span><strong></strong>${chapter === 2 ? '<i></i><i></i><i></i>' : ''}${chapter === 0 ? '<span class="dr-off-goal">Máy tắt <b>?</b></span>' : ''}</div>
      <div class="dr-gate" role="img" aria-label="Cổng đang khóa">
        <div class="dr-arch"><div class="dr-doors"></div>
          <svg viewBox="0 0 40 43" aria-hidden="true"><path d="M10 23V15a10 10 0 0 1 20 0v8" fill="none" stroke="#fff0b5" stroke-width="6"/><rect x="3" y="18" width="34" height="23" rx="6" fill="#ffc340" stroke="#804231" stroke-width="2"/><path d="M7 22h26" stroke="#fff8af" stroke-width="3" stroke-linecap="round"/><path d="M17 32q-5-8 3-8t3 8l1 5h-8Z" fill="#804231"/></svg>
        </div><i></i>
      </div>
      ${[1, 2, 3, 4].map((n, i) => `<div class="dr-terminal" role="img" style="left:${21 + i * 17}%"><div class="dr-monitor"><div class="dr-face"><b></b><i></i></div></div><div class="dr-base"></div><div class="dr-terminal-tag">${n} <span></span></div></div>`).join('')}
      <div class="dr-hero"><img src="${api.hero}" alt="Rồng con" draggable="false"></div>
    </div>`;
  }

  window.labs = window.labs || {};
  window.labs[8] = (root, api) => {
    let chapter = [1, 2, 3].includes(api.startStage) ? api.startStage - 1 : 0;
    let order = [], current, busy = false, done = false, disposed = false, speed = 1, dragged = null;
    let timer, finishWait;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = selector => root.querySelector(selector);
    const $$ = selector => Array.from(root.querySelectorAll(selector));
    const action = name => $('[data-op="' + name + '"]');
    const pause = ms => new Promise(resolve => {
      finishWait = resolve;
      timer = setTimeout(() => resolve(!disposed), ms / speed);
    });
    const report = (msg, tone = '') => {
      const bar = $('.dr-line');
      bar.textContent = msg;
      bar.dataset.tone = tone;
    };
    function charge(n) {
      $('.dr-score strong').textContent = chapter === 0 ? (n ?? '?') : n + ' / 3';
      $$('.dr-score i').forEach((gem, i) => gem.classList.toggle('dr-lit', i < n));
    }
    function power(index, value) {
      const machine = $$('.dr-terminal')[index];
      machine.classList.toggle('dr-on', value === true);
      machine.classList.toggle('dr-unknown', value == null);
      const status = value == null ? '?' : value ? 'Bật' : 'Tắt';
      machine.setAttribute('aria-label', 'Máy ' + (index + 1) + ' · ' + status);
      machine.querySelector('span').textContent = '· ' + status;
      if (chapter === 0) $('.dr-off-goal b').textContent = value == null ? '?' : '4 / 4';
      if (chapter === 1) $('.dr-score strong').textContent = $$('.dr-on').length + ' / 4';
    }
    function showChapter() {
      current = chapters[chapter];
      done = busy = false;
      order = [];
      root.innerHTML = `<div class="dr-game">
        <div class="dr-objective"><div><b>Chặng ${chapter + 1}/3</b> ${current.title}</div><p>${current.purpose} ${current.task}</p></div>
        ${lessonBar()}
        ${scene(api, chapter)}
        <div class="dr-line" role="status" aria-live="polite"></div>
        <div class="dr-console">
          <div class="dr-bank"><div class="dr-caption">${icon('var')}Chọn ở đây</div><div class="dr-pieces"></div></div>
          <div class="dr-code"><div class="dr-caption">${icon('event')}Em đã xếp <span></span></div><div class="dr-pieces"></div></div>
        </div>
        <div class="dr-controls">
          <button type="button" class="secondary" data-op="hint">${icon('bulb')}Gợi ý</button>
          <button type="button" class="secondary" data-op="reset">${icon('redo')}Xếp lại</button>
          <button type="button" class="secondary" data-op="speed" title="Đổi tốc độ chạy lệnh">${icon('fast')}<span>${speed}×</span></button>
          <button type="button" class="primary" data-op="run">${icon('play')}Chạy thử</button>
          <button type="button" class="primary" data-op="next" hidden>Tiếp theo${icon('move')}</button>
        </div>
      </div>`;
      charge(chapter ? 0 : null);
      $$('.dr-terminal').forEach((m, i) => power(i, chapter ? chapter === 2 : null));
      $('.dr-hero').style.left = chapter === 2 ? '63.5%' : '9%';
      drawBlocks();
      report('Chạm một khối để xếp. Chạm lại để gỡ.');
      showCue(true);
    }
    function piece(index, position) {
      const [text, kind] = current.pieces[index];
      const label = text.replace(/[\[\]]/g, '');
      const inCode = position != null;
      const used = !inCode && order.includes(index);
      const depth = inCode && (busy || done) ? current.indent[position] : 0;
      const attrs = inCode ? 'data-remove="' + position + '" style="--dr-depth:' + depth + '"' : 'data-pick="' + index + '"';
      return `<button type="button" class="dr-block dr-${kind}${used ? ' dr-used' : ''}" ${attrs}
        aria-label="${inCode ? 'Gỡ lệnh ' + (position + 1) + ' · ' : used ? 'Đã thêm · ' : 'Thêm · '}${label}"
        ${used || busy || done ? 'disabled' : 'draggable="true"'}>
        ${inCode ? '<b>' + (position + 1) + '</b>' : icon(used ? 'tick' : kind)}
        <span>${text.replace(/\[([^\]]+)\]/g, '<em>$1</em>')}</span>
        ${used ? '' : icon(inCode ? 'close' : 'plus')}
      </button>`;
    }
    function drawBlocks() {
      const total = current.pieces.length;
      $('.dr-bank .dr-pieces').innerHTML = current.pieces.map((_, i) => piece(i)).join('');
      $('.dr-code .dr-pieces').innerHTML = current.pieces.map((_, n) => {
        if (n < order.length) return piece(order[n], n);
        return '<div class="dr-empty"><b>' + (n + 1) + '</b>' + (n === order.length ? 'Chờ em chọn…' : '') + '</div>';
      }).join('');
      $('.dr-code .dr-caption span').textContent = order.length + '/' + total;
      action('reset').disabled = !order.length || busy;
      action('hint').disabled = done || busy;
      action('run').disabled = busy;
      action('run').hidden = done;
      action('next').hidden = !done;
      action('speed').setAttribute('aria-label', 'Tốc độ chạy ' + speed + ' lần. Nhấn để đổi tốc độ.');
    }
    function showCue(initial=false) {
      if(done||busy)return;
      const choices=current.solutions;
      let at=0,possible=choices;
      while(at<order.length){
        const keep=possible.filter(seq=>seq[at]===order[at]);
        if(!keep.length)break;
        possible=keep;at++;
      }
      if(at<order.length){
        const el=$('[data-remove="'+at+'"]');
        el.classList.add('dr-fix');api.coach('gatefix',el);
        report('Chạm để gỡ khối số '+(at+1)+'.','fix');
      }else if(at===current.pieces.length){
        api.coach('ready',action('run'));
        action('run').classList.add('ready-run');
      }else{
        action('run').classList.remove('ready-run');
        api.coach('gate'+chapter+at,$('[data-pick="'+possible[0][at]+'"]'),null,initial);
      }
    }
    function changed(added) {
      api.sfx('tap');
      drawBlocks();
      if (order.length === current.pieces.length) report(['Bấm “Chạy thử” và xem các dấu hỏi đổi thành gì nhé!', 'Bấm “Chạy thử” rồi đếm xem Mây bật được mấy máy!', 'Bấm “Chạy thử” rồi xem ba viên ngọc sáng lên nhé!'][chapter]);
      else if (added != null) report(current.explain[added]);
      else report('Chọn lệnh tiếp theo. Chạm vào lệnh đã xếp để gỡ.');
      showCue();
    }
    function guide(isHint) {
      let at = 0, paths = current.solutions;
      for (; at < order.length; at++) {
        const candidates = paths.filter(path => path[at] === order[at]);
        if (!candidates.length) break;
        paths = candidates;
      }
      $$('.dr-mark, .dr-fix').forEach(node => node.classList.remove('dr-mark', 'dr-fix'));
      if (at === current.pieces.length) {
        if (isHint) report('Từng lệnh đều đúng chỗ rồi. Bấm “Chạy thử” nhé!', 'ok');
        return true;
      }
      const wrong = at < order.length;
      const note = wrong ? 'Xem lại lệnh ' + (at + 1) + '. ' : '';
      if (wrong) $('[data-remove="' + at + '"]').classList.add('dr-fix');
      if (isHint) {
        for (const path of paths) {
          const expected = path[at];
          const selector = order.includes(expected) ? '[data-remove="' + order.indexOf(expected) + '"]' : '[data-pick="' + expected + '"]';
          $(selector).classList.add('dr-mark');
        }
      }
      if(wrong)report('Chạm khối số '+(at+1)+' để gỡ ra nhé.','fix');
      else report(current.clues[at], 'help');
      if(isHint)api.point();
      return false;
    }

    async function run() {
      if (busy || done) return;
      if (!guide(false)) {
        api.sfx('bad');showCue();api.point();
        return;
      }
      busy = true;
      api.coach('watch',null);
      drawBlocks();
      api.sfx('tap');
      const frame = $('.dr-world').getBoundingClientRect();
      if (frame.top < 0 || frame.bottom > innerHeight) $('.dr-world').scrollIntoView({block: 'start', behavior: reduced ? 'instant' : 'smooth'});
      const step = (index, message, duration = 700) => {
        $$('.dr-running').forEach(b => b.classList.remove('dr-running'));
        $('[data-remove="' + index + '"]').classList.add('dr-running');
        report(message, 'active');
        return pause(duration);
      };
      const dragon = $('.dr-hero');
      if (chapter === 0) {
        if (!await step(0, 'Lá cờ ra hiệu cho chương trình bắt đầu.')) return;
        for (let n = 1; n < 3; n++) {
          const isScore = order[n] === 0;
          if (isScore) charge(0);
          else $$('.dr-terminal').forEach((m, i) => power(i, false));
          api.tone(isScore ? 554 : 440, .21, .12);
          if (!await step(n, isScore ? 'Hộp điểm bắt đầu với số 0.' : 'Cả 4 máy đang tắt.', 1000)) return;
        }
      } else if (chapter === 1) {
        for (let i = 0; i < 4; i++) {
          if (!await step(0, 'Lượt ' + (i + 1) + '/4 · Tìm máy tiếp theo.', 470)) return;
          dragon.style.setProperty('--dr-travel', 580 / speed + 'ms');
          dragon.style.left = 12.5 + i * 17 + '%';
          if (!await step(1, 'Rồng đi đến máy ' + (i + 1) + '.', 680)) return;
          if (!await step(2, 'Đã chạm máy ' + (i + 1) + '! Điều kiện là Đúng.', 600)) return;
          power(i, true);
          api.tone([392, 494, 587, 784][i], .3, .17);
          api.burst($$('.dr-monitor')[i]);
          if (!await step(3, 'Máy ' + (i + 1) + ' sáng lên. Biến “máy đang bật” là Đúng.', 770)) return;
        }
      } else {
        if (!await step(0, 'Cả 4 máy cùng bật. Mây được lấy điểm!', 970)) return;
        for (let i = 1; i <= 3; i++) {
          if (!await step(1, 'Lượt ' + i + '/3 · Thu năng lượng cho cổng sao.', 530)) return;
          charge(i);
          api.tone([523, 659, 784][i - 1], .34, .16);
          api.burst($$('.dr-score i')[i - 1]);
          if (!await step(2, 'Thêm 1 điểm. Bây giờ có ' + (i - 1) + ' + 1 = ' + i + ' điểm.', 840)) return;
        }
        if (!await step(3, 'Đủ 3 điểm. Mở cổng được rồi!', 960)) return;
        $('.dr-gate').classList.add('dr-open');
        $('.dr-gate').setAttribute('aria-label', 'Cổng đã mở');
        api.burst($('.dr-gate'));
        api.sfx('good');
        if (!await step(4, 'Mây về nhà rồi!', 740)) return;
        dragon.style.setProperty('--dr-travel', 880 / speed + 'ms');
        dragon.style.left = '90%';
        if (!await pause(920)) return;
        dragon.classList.add('dr-away');
      }
      busy = false;
      done = true;
      drawBlocks();
      report(current.finish, 'ok');
      if (chapter < 2) {
        api.sfx('good');
        api.coach('gateok'+chapter,action('next'));
        api.stage(chapter + 2);
        action('next').focus({preventScroll: true});
      } else {
        action('next').hidden = true;
        action('reset').disabled = true;
        api.coach('gateok2',null);api.win();
      }
    }
    function click(event) {
      const btn = event.target.closest('button');
      if (!btn || btn.disabled || !root.contains(btn)) return;
      const {op, pick, remove} = btn.dataset;
      if (op === 'speed') {
        speed = speed === 1 ? 2 : 1;
        btn.querySelector('span').textContent = speed + '×';
        btn.setAttribute('aria-label', 'Tốc độ chạy ' + speed + ' lần. Nhấn để đổi tốc độ.');
        api.sfx('tap');
        return;
      }
      if (busy || disposed) return;
      if (op === 'next' && done && chapter < 2) {
        chapter++;
        showChapter();
        api.sfx('tap');
        if ($('.dr-objective').getBoundingClientRect().top < 0) $('.dr-objective').scrollIntoView({block: 'start', behavior: reduced ? 'instant' : 'smooth'});
        if (event.detail === 0) $('[data-pick]').focus({preventScroll: true});
      } else if (op === 'reset') {
        showChapter();
        api.sfx('tap');
      } else if (!done && op === 'hint') {
        api.sfx('tap');
        guide(true);
      } else if (op === 'run') run();
      else if (!done && (pick != null || remove != null)) {
        if (pick != null) order.push(Number(pick));
        else order.splice(Number(remove), 1);
        changed(pick);
        if (event.detail === 0) ($('.dr-bank button:enabled') || action('run')).focus({preventScroll: true});
      }
    }
    function dragstart(event) {
      const b = event.target.closest('.dr-block:enabled');
      if (!b || busy || done) return;
      dragged = {index: Number(b.dataset.pick ?? order[b.dataset.remove]), from: b.dataset.remove == null ? -1 : Number(b.dataset.remove)};
      event.dataTransfer.effectAllowed = 'move';
      event.dataTransfer.setData('text/plain', b.textContent);
    }
    function clearDrop() {
      $$('.dr-over').forEach(el => el.classList.remove('dr-over'));
    }
    function dragover(event) {
      if (!dragged) return;
      const target = event.target.closest('[data-remove], .dr-empty, .dr-bank, .dr-code');
      clearDrop();
      if (target && !(target.matches('.dr-bank') && dragged.from === -1)) {
        event.preventDefault();
        target.classList.add('dr-over');
      }
    }
    function drop(event) {
      if (!dragged || busy || done) return;
      event.preventDefault();
      const {from, index} = dragged;
      const inBank = event.target.closest('.dr-bank');
      const inCode = event.target.closest('.dr-code');
      const target = event.target.closest('[data-remove]');
      if (inCode || inBank) {
        if (from !== -1) order.splice(from, 1);
        if (inCode) order.splice(target ? Number(target.dataset.remove) : order.length, 0, index);
        changed(inCode ? index : null);
      }
      dragend();
    }
    function dragend() {
      dragged = null;
      clearDrop();
    }
    const handlers = {click, dragstart, dragover, drop, dragend};
    showChapter();
    for (const [name, fn] of Object.entries(handlers)) root.addEventListener(name, fn);
    return () => {
      disposed = true;
      clearTimeout(timer);
      if (finishWait) finishWait(false);
      for (const [name, fn] of Object.entries(handlers)) root.removeEventListener(name, fn);
    };
  };
})();
