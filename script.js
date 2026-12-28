(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    btn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); btn.focus(); }
  });

  var tabs = document.querySelector('.tabs');
  if (tabs) {
    var stage = document.querySelector('.stage');
    var panes = stage.querySelectorAll('.pane');
    var show = function (name) {
      stage.dataset.theme = name;
      panes.forEach(function (p) {
        var on = p.dataset.pane === name;
        p.classList.toggle('is-active', on);
        p.inert = !on;
      });
      tabs.querySelectorAll('button').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.show === name));
      });
    };
    tabs.hidden = false;
    show('finzo');
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (b) show(b.dataset.show);
    });
  }

  var copy = document.querySelector('.copy-btn');
  if (copy && navigator.clipboard) {
    var status = document.getElementById('copy-status');
    var timer;
    copy.hidden = false;
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(copy.dataset.copy).then(function () {
        copy.textContent = 'הועתק';
        status.textContent = 'כתובת המייל הועתקה';
      }, function () {
        status.textContent = 'ההעתקה נכשלה, אפשר לסמן את הכתובת ולהעתיק';
        copy.textContent = 'לא הועתק';
      });
      clearTimeout(timer);
      timer = setTimeout(function () { copy.textContent = 'העתקה'; status.textContent = ''; }, 2000);
    });
  }

  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      // Also reveal blocks already scrolled past (anchor jumps).
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { io.observe(el); });
})();
