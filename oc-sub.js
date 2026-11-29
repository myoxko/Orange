(function(){
  var root = document.documentElement, $ = function(s, r){ return (r || document).querySelector(s); }, $$ = function(s, r){ return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mode = 'dark'; try { mode = localStorage.getItem('oc-theme') || 'dark'; } catch (e) {}
  function apply(m){ mode = m; root.setAttribute('data-oc', m); try { localStorage.setItem('oc-theme', m); } catch (e) {} }
  apply(mode);
  var tb = $('#theme'); if (tb) tb.addEventListener('click', function(){ apply(mode === 'dark' ? 'light' : 'dark'); });
  /* stars */
  var c = $('#stars'), x = c.getContext('2d'), W, H, D = Math.min(2, devicePixelRatio || 1), S = [];
  for (var i = 0; i < 260; i++) S.push([Math.random(), Math.random(), .3 + Math.random() * 1.2, Math.random() * 6.28]);
  function size(){ W = innerWidth; H = innerHeight; c.width = W * D; c.height = H * D; x.setTransform(D, 0, 0, D, 0, 0); }
  size(); addEventListener('resize', size);
  (function loop(t){ x.clearRect(0, 0, W, H); var ink = mode === 'dark' ? '255,255,255' : '40,40,60', base = mode === 'dark' ? .75 : .25;
    S.forEach(function(s){ var a = (.35 + .65 * (.5 + .5 * Math.sin(t / 1400 + s[3]))) * base; x.fillStyle = 'rgba(' + ink + ',' + a.toFixed(3) + ')'; x.beginPath(); x.arc(s[0] * W, (s[1] * H + scrollY * .04 * s[2]) % H, s[2], 0, 6.283); x.fill(); });
    if (!reduce) requestAnimationFrame(loop); })(0);
  /* reveal, every time it comes back into view */
  if ('IntersectionObserver' in window && !reduce) { var io = new IntersectionObserver(function(es){ es.forEach(function(e){ e.target.classList.toggle('in', e.isIntersecting); }); }, { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(function(el){ io.observe(el); }); }
  else $$('.rv').forEach(function(el){ el.classList.add('in'); });
  /* in-page index: highlight the section in view */
  var sn = $('.secnav'); if (sn && 'IntersectionObserver' in window) { var links = $$('a', sn); var sio = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) links.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id); }); }); }, { rootMargin: '-45% 0px -50% 0px' }); links.forEach(function(a){ var t = $(a.getAttribute('href')); if (t) sio.observe(t); }); }
  window.OC = { $: $, $$: $$, reduce: reduce, store: function(k, v){ try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } } };
})();
