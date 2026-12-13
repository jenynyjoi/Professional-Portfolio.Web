/* Full-screen image viewer for project story pages (click / Enter, arrows, Esc). */
(function () {
  var art = document.getElementById('st-art'); if (!art) return;
  var lb, im, cap, ct, items = [], i = 0, last = null;
  var SEL = '.st-ph, .sh-i';
  function mark() {
    art.querySelectorAll(SEL).forEach(function (f) {
      if (f.dataset.fs) return; f.dataset.fs = '1';
      f.setAttribute('tabindex', '0'); f.setAttribute('role', 'button'); f.setAttribute('aria-label', 'View image full screen');
    });
  }
  new MutationObserver(mark).observe(art, { childList: true, subtree: true }); mark();
  function build() {
    lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Image viewer');
    lb.innerHTML = '<button type="button" class="x" aria-label="Close full screen">Close \u2715</button><button type="button" class="pv" aria-label="Previous image">\u2190 Prev</button><button type="button" class="nx" aria-label="Next image">Next \u2192</button><figure><img alt=""><figcaption></figcaption></figure><p class="ct mono"></p>';
    document.body.appendChild(lb); im = lb.querySelector('img'); cap = lb.querySelector('figcaption'); ct = lb.querySelector('.ct');
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.closest('.x')) close(); else if (e.target.closest('.pv')) go(-1); else if (e.target.closest('.nx')) go(1); });
  }
  function show() {
    var it = items[i]; im.src = it.src; im.alt = it.alt; cap.textContent = it.cap; ct.textContent = items.length > 1 ? (i + 1) + ' / ' + items.length : '';
    lb.querySelector('.pv').style.display = lb.querySelector('.nx').style.display = items.length > 1 ? '' : 'none';
  }
  function go(d) { i = (i + d + items.length) % items.length; show(); }
  function open(frame) {
    if (!lb) build();
    items = Array.prototype.map.call(art.querySelectorAll(SEL), function (f) {
      var g = f.querySelector('img'), fc = f.closest('figure'), c = fc && fc.querySelector('figcaption');
      return { el: f, src: g ? (g.currentSrc || g.src) : '', alt: g ? g.alt : '', cap: c ? c.textContent : '' };
    }).filter(function (x) { return x.src; });
    i = Math.max(0, items.findIndex(function (x) { return x.el === frame; }));
    last = document.activeElement; show(); lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add('on'); lb.querySelector('.x').focus(); });
  }
  function close() { lb.classList.remove('on'); lb.hidden = true; im.removeAttribute('src'); if (last && last.focus) last.focus(); }
  art.addEventListener('click', function (e) { var f = e.target.closest(SEL); if (f) open(f); });
  art.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches(SEL)) { e.preventDefault(); open(e.target); } });
  document.addEventListener('keydown', function (e) {
    if (!lb || lb.hidden) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'Tab') { var b = [].slice.call(lb.querySelectorAll('button')).filter(function (x) { return x.style.display !== 'none'; }), a = document.activeElement, f = b[0], l = b[b.length - 1]; if (e.shiftKey && a === f) { e.preventDefault(); l.focus(); } else if (!e.shiftKey && a === l) { e.preventDefault(); f.focus(); } }
  }, true);
})();