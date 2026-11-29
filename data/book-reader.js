/* 그림책 읽기 (2026-11-29)
 * data/orange-data.js 의 작품에 book(폴더)·pages(쪽 수)가 있으면, 작품 상세 창에
 *  - 「그림책 읽기」 버튼을 달고, 표지를 누르면 책을 펼쳐요.
 *  - '만든 과정' 세 칸을 책 속 장면(bookProc 쪽 번호)으로 바꿔요.
 * 쪽 이미지는 <book>/p01.webp, p02.webp ... 이름으로 둬요.
 * home · village · museum · messages · studio 다섯 페이지가 같이 써요. */
(function(){
  var D = window.ORANGE_DATA; if (!D) return;
  var books = {}; D.works.forEach(function(w){ if (w.book && w.pages) books[w.id] = w; });
  if (!Object.keys(books).length) return;
  function page(w, n){ return w.book + '/p' + String(n).padStart(2, '0') + '.webp'; }
  var BOOK_IC = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10.3 5.2 7.9 4.6 4 4.8v13.4c3.9-.2 6.3.4 8 1.7m0-13.4c1.7-1.3 4.1-1.9 8-1.7v13.4c-3.9-.2-6.3.4-8 1.7m0-13.4v13.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';

  var css = '' +
    '.ob-read{position:fixed;inset:0;z-index:120;display:flex;flex-direction:column;background:rgba(5,6,13,.9);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transition:opacity .28s ease}' +
    '.ob-read[hidden]{display:none}.ob-read.on{opacity:1}' +
    '.ob-bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;color:#fff;font:700 11px/1.2 var(--mono,ui-monospace,monospace);letter-spacing:.14em;text-transform:uppercase}' +
    '.ob-bar b{color:var(--orange,#ff6a1f)}' +
    '.ob-x,.ob-nav{border:0;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;cursor:pointer;display:grid;place-items:center}' +
    '.ob-x{width:36px;height:36px;font-size:20px;line-height:1}.ob-x:hover,.ob-nav:hover{background:rgba(255,255,255,.22)}' +
    '.ob-x:focus-visible,.ob-nav:focus-visible{outline:2px solid var(--orange,#ff6a1f);outline-offset:2px}' +
    '.ob-stage{position:relative;flex:1;min-height:0;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;padding:0 72px;touch-action:pan-y}' +
    '.ob-stage img{max-width:100%;max-height:100%;object-fit:contain;border-radius:6px;box-shadow:0 30px 80px rgba(0,0,0,.55);background:#fafafa;transform:translateY(16px) scale(.97);opacity:0;transition:transform .45s cubic-bezier(.2,.85,.25,1),opacity .3s ease;user-select:none;-webkit-user-drag:none}' +
    '.ob-read.on .ob-stage img{transform:none;opacity:1}.ob-stage img.fade{opacity:0}' +
    '.ob-nav{position:absolute;top:50%;width:46px;height:46px;margin-top:-23px}.ob-nav svg{width:20px;height:20px}' +
    '.ob-nav.prev{left:14px}.ob-nav.next{right:14px}.ob-nav[disabled]{opacity:.25;cursor:default}' +
    '.ob-prog{height:3px;margin:16px 18px 22px;border-radius:3px;background:rgba(255,255,255,.12);overflow:hidden}' +
    '.ob-prog i{display:block;height:100%;background:var(--orange,#ff6a1f);transition:width .35s ease}' +
    '@media (max-width:760px){.ob-stage{padding:0 12px}.ob-nav{top:auto;bottom:-8px;margin:0}.ob-nav.prev{left:calc(50% - 56px)}.ob-nav.next{right:calc(50% - 56px)}.ob-prog{margin-top:64px}}' +
    '@media (prefers-reduced-motion:reduce){.ob-read,.ob-stage img{transition:none}}' +
    '.pv-cv.ob-cv{cursor:pointer}.ob-open{position:absolute;right:14px;bottom:14px;z-index:2;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;background:rgba(255,255,255,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#141418;font-size:12px;font-weight:700;pointer-events:none}' +
    '.ob-open svg{width:15px;height:15px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var arrow = function(d){ return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
  var R = document.createElement('div'); R.className = 'ob-read'; R.hidden = true;
  R.setAttribute('role', 'dialog'); R.setAttribute('aria-modal', 'true');
  R.innerHTML = '<div class="ob-bar"><span><b>Picture Book</b> · <span class="ob-t"></span></span><button type="button" class="ob-x" aria-label="그림책 닫기">×</button></div>' +
    '<div class="ob-stage"><button type="button" class="ob-nav prev" aria-label="앞 장">' + arrow(-1) + '</button><img alt="" draggable="false"><button type="button" class="ob-nav next" aria-label="다음 장">' + arrow(1) + '</button></div>' +
    '<div class="ob-prog"><i></i></div>';
  document.body.appendChild(R);
  var img = R.querySelector('.ob-stage img'), prev = R.querySelector('.prev'), next = R.querySelector('.next'), bar = R.querySelector('.ob-prog i');
  var cur = null, at = 1, back = null, hideT = 0, swapT = 0;

  function show(n, instant){
    at = Math.max(1, Math.min(cur.pages, n));
    var src = page(cur, at);
    clearTimeout(swapT);
    if (instant) img.src = src;
    else { img.classList.add('fade'); swapT = setTimeout(function(){ img.src = src; img.onload = function(){ img.classList.remove('fade'); }; }, 160); }
    img.alt = cur.t + ' ' + at + '쪽';
    prev.disabled = at === 1; next.disabled = at === cur.pages;
    bar.style.width = (at / cur.pages * 100) + '%';
    [at + 1, at + 2].forEach(function(k){ if (k <= cur.pages) { var p = new Image(); p.src = page(cur, k); } });
  }
  function open(w){
    cur = w; clearTimeout(hideT); back = document.activeElement;
    R.querySelector('.ob-t').textContent = w.t; R.setAttribute('aria-label', w.t + ' 그림책');
    img.classList.remove('fade'); show(1, true);
    R.hidden = false; document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ R.classList.add('on'); }); });
    R.querySelector('.ob-x').focus();
  }
  function close(){
    if (R.hidden) return;
    R.classList.remove('on'); document.documentElement.style.overflow = '';
    if (back && back.focus) back.focus();
    hideT = setTimeout(function(){ if (!R.classList.contains('on')) R.hidden = true; }, 300);
  }
  R.querySelector('.ob-x').addEventListener('click', close);
  prev.addEventListener('click', function(){ show(at - 1); });
  next.addEventListener('click', function(){ show(at + 1); });
  img.addEventListener('click', function(e){ if (swiped) { swiped = false; return; } var r = img.getBoundingClientRect(); show(at + (e.clientX < r.left + r.width / 2 ? -1 : 1)); });
  R.addEventListener('click', function(e){ if (e.target === R || e.target.classList.contains('ob-stage')) close(); });
  var sx = null, swiped = false;
  R.addEventListener('pointerdown', function(e){ sx = e.clientX; });
  R.addEventListener('pointerup', function(e){ if (sx === null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) { swiped = true; setTimeout(function(){ swiped = false; }, 400); } if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1)); });
  addEventListener('keydown', function(e){
    if (R.hidden) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight') show(at + 1);
    else if (e.key === 'ArrowLeft') show(at - 1);
  }, true);

  /* 작품 상세 창(#pv)이 그려질 때마다 그림책이면 버튼·표지·만든 과정을 손봐요 */
  function decorate(){
    var pv = document.getElementById('pv'); if (!pv) return;
    var w = books[pv.dataset.w]; if (!w) return;
    var acts = pv.querySelector('.pv-acts');
    if (acts && !acts.querySelector('[data-book]')) acts.insertAdjacentHTML('beforeend', '<button class="btn" type="button" data-book="' + w.id + '">' + BOOK_IC + '그림책 읽기</button>');
    var cv = pv.querySelector('.pv-cv');
    if (cv && !cv.classList.contains('ob-cv')) { cv.classList.add('ob-cv'); cv.setAttribute('data-book', w.id); cv.insertAdjacentHTML('beforeend', '<span class="ob-open">' + BOOK_IC + '펼쳐 읽기 · ' + w.pages + '장</span>'); }
    (w.bookProc || []).forEach(function(n, i){ var f = pv.querySelectorAll('.pv-proc figure img')[i]; if (f && f.getAttribute('src') !== page(w, n)) f.src = page(w, n); });
  }
  function watch(){ var box = document.getElementById('pvB'); if (!box) return false; new MutationObserver(decorate).observe(box, { childList: true }); return true; }
  if (!watch()) document.addEventListener('DOMContentLoaded', watch);
  document.addEventListener('click', function(e){ var b = e.target.closest && e.target.closest('[data-book]'); if (!b) return; var w = books[b.dataset.book]; if (w) { e.preventDefault(); e.stopPropagation(); open(w); } }, true);
  window.OrangeBook = { open: function(id){ if (books[id]) open(books[id]); } };
})();
