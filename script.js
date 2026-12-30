(function () {
  var $$ = function (q) { return Array.prototype.slice.call(document.querySelectorAll(q)); };

  // ASR / RR toggle
  $$('.seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.seg button').forEach(function (o) { o.classList.toggle('on', o === b); o.setAttribute('aria-pressed', o === b); });
      $$('.hm-panel').forEach(function (p) { p.hidden = p.id !== b.dataset.hm; });
    });
  });

  // copy BibTeX
  document.getElementById('copy').addEventListener('click', function () {
    var btn = this;
    navigator.clipboard.writeText(document.getElementById('bibtex').textContent).then(function () {
      btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
    });
  });

  if (!('IntersectionObserver' in window)) return;

  // active section in the nav
  var links = $$('.links a');
  var spy = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle('cur', l.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(function (s) { spy.observe(s); });

  // motion: blocks rise in and bars grow once visible (skipped for reduced motion)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  $$('main h2, .sub, .lead, .feat > div, .case, .rounds > li, .figure, .steps li, .risk, .find, .bib, .rel').forEach(function (el) { el.classList.add('rv'); io.observe(el); });
  $$('.hb, .pbs').forEach(function (el) { el.classList.add('grow'); io.observe(el); });
})();
