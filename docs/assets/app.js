// Small, optional conveniences. The site reads fully without this file.
(function () {
  // Design choice: kept in this browser only.
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-use-design]');
    if (!b) return;
    try { localStorage.setItem('design', b.getAttribute('data-use-design')); } catch (err) {}
    location.href = '/';
  });
  // The story player. Without this script the scenes are simply a page of text.
  var st = document.getElementById('story');
  if (st) (function () {
    var scenes = Array.prototype.slice.call(st.querySelectorAll('.scene')), i = 0, playing = false, timer = null, left = 0, started = 0;
    var play = document.getElementById('st-play'), pos = document.getElementById('st-pos'), fill = document.getElementById('st-fill'), all = document.getElementById('st-all'), voice = document.getElementById('st-voice');
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var total = scenes.reduce(function (n, s) { return n + (+s.dataset.seconds); }, 0);
    function before(k) { var n = 0; for (var j = 0; j < k; j++) n += +scenes[j].dataset.seconds; return n; }
    var speaking = false, due = false;
    function say() {
      if (!window.speechSynthesis) return; speechSynthesis.cancel(); speaking = false;
      if (!voice.checked) return;
      var c = scenes[i].cloneNode(true); Array.prototype.forEach.call(c.querySelectorAll('sup,.sc-n'), function (x) { x.remove(); });
      var u = new SpeechSynthesisUtterance(c.textContent.replace(/\s+/g, ' ')); u.lang = 'en-GB';
      // With the voice on, the scene waits for the speech to end, then rests 0.7 s (studio.c's note).
      u.onend = u.onerror = function () { speaking = false; if (due && playing) { due = false; setTimeout(function () { if (playing) advance(); }, 700); } };
      speaking = true; speechSynthesis.speak(u);
    }
    function advance() { if (i === scenes.length - 1) { stop(); fill.style.width = '100%'; return; } show(i + 1, true); arm(scenes[i].dataset.seconds * 1000); }
    function show(k, speak) {
      i = Math.max(0, Math.min(scenes.length - 1, k));
      scenes.forEach(function (s, j) { s.classList.toggle('on', j === i); });
      pos.textContent = 'Scene ' + (i + 1) + ' of ' + scenes.length + ': ' + scenes[i].querySelector('.sc-title').textContent + (playing ? '' : ' (paused)');
      fill.style.width = (100 * before(i) / total) + '%';
      if (speak) say();
    }
    function stop() { playing = false; clearTimeout(timer); st.classList.add('paused'); play.textContent = 'Play'; if (window.speechSynthesis) speechSynthesis.cancel(); show(i); }
    function arm(ms) { left = ms; started = Date.now(); clearTimeout(timer); due = false; timer = setTimeout(function () { if (speaking) { due = true; return; } advance(); }, ms); }
    function start() {
      if (!st.classList.contains('staged')) stage(true);
      if (i === scenes.length - 1 && fill.style.width === '100%') show(0);
      playing = true; st.classList.remove('paused'); play.textContent = 'Pause'; show(i, true);
      if (!still) arm(left > 0 ? left : scenes[i].dataset.seconds * 1000);
    }
    function pause() { left = Math.max(0, left - (Date.now() - started)); var keep = left; stop(); left = keep; }
    function go(d) { left = 0; show(i + d, playing); if (playing && !still) arm(scenes[i].dataset.seconds * 1000); }
    function stage(on) { st.classList.toggle('staged', on); all.textContent = on ? 'All scenes as text' : 'Back to the player'; if (!on) { stop(); left = 0; } else show(i); }
    play.addEventListener('click', function () { playing ? pause() : start(); });
    document.getElementById('st-prev').addEventListener('click', function () { go(-1); });
    document.getElementById('st-next').addEventListener('click', function () { go(1); });
    all.addEventListener('click', function () { stage(!st.classList.contains('staged')); });
    voice.addEventListener('change', function () { st.classList.toggle('voice-on', voice.checked); if (playing) say(); else if (window.speechSynthesis) speechSynthesis.cancel(); });
    st.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'A') return;
      if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
      if (e.key === ' ' && e.target.tagName !== 'BUTTON') { playing ? pause() : start(); e.preventDefault(); }
    });
    window.addEventListener('pagehide', function () { if (window.speechSynthesis) speechSynthesis.cancel(); });
    if (still) play.textContent = 'Play';
    st.classList.add('paused'); stage(true);
  })();
  // Timeline filters.
  var tl = document.getElementById('timeline');
  if (!tl) return;
  var era = document.getElementById('f-era'), th = document.getElementById('f-thread'), ty = document.getElementById('f-type'), q = document.getElementById('f-q'), count = document.getElementById('f-count');
  var facts = Array.prototype.slice.call(tl.querySelectorAll('.fact'));
  var p = new URLSearchParams(location.search);
  if (p.get('era')) era.value = p.get('era');
  if (p.get('thread')) th.value = p.get('thread');
  if (p.get('source')) ty.value = p.get('source');
  if (p.get('q')) q.value = p.get('q');
  function apply() {
    var n = 0, words = q.value.trim().toLowerCase();
    facts.forEach(function (f) {
      var ok = (!era.value || f.dataset.era === era.value) &&
        (!th.value || (' ' + f.dataset.threads + ' ').indexOf(' ' + th.value + ' ') >= 0) &&
        (!ty.value || f.dataset.type === ty.value) &&
        (!words || f.textContent.toLowerCase().indexOf(words) >= 0);
      f.parentNode.hidden = !ok; if (ok) n++;
    });
    Array.prototype.forEach.call(tl.querySelectorAll('h2'), function (h) {
      var el = h.nextElementSibling, any = false;
      while (el && el.tagName !== 'H2') { if (!el.hidden) any = true; el = el.nextElementSibling; }
      h.hidden = !any;
    });
    count.textContent = n + ' of ' + facts.length + ' facts';
  }
  [era, th, ty].forEach(function (el) { el.addEventListener('change', apply); });
  q.addEventListener('input', apply);
  apply();
})();
