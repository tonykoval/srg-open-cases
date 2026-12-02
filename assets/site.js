/* Top bar: menu button on narrow screens, closing of the grouped menus, theme switch.
   Without this script the menus still open (they are <details>), the full navigation is shown on narrow screens,
   and the theme follows the system setting. */
(function () {
  var d = document, root = d.documentElement, head = d.querySelector('.site-header');
  if (!head) return;
  var burger = head.querySelector('.nav-toggle'), menus = [].slice.call(head.querySelectorAll('details.menu'));
  function closeMenus(except) { menus.forEach(function (m) { if (m !== except) m.open = false; }); }
  function setNav(open) { head.classList.toggle('open', open); if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false'); if (!open) closeMenus(); }
  if (burger) burger.addEventListener('click', function () { setNav(!head.classList.contains('open')); });
  menus.forEach(function (m) { m.addEventListener('toggle', function () { if (m.open) closeMenus(m); }); });
  d.addEventListener('click', function (ev) { if (!head.contains(ev.target)) closeMenus(); });
  d.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape') return;
    var m = menus.filter(function (x) { return x.open; })[0];
    if (m) { m.open = false; m.querySelector('summary').focus(); }
    else if (head.classList.contains('open')) { setNav(false); burger.focus(); }
  });
  head.addEventListener('focusout', function (ev) { if (ev.relatedTarget && !head.contains(ev.relatedTarget)) closeMenus(); });

  var tb = head.querySelector('.theme-toggle');
  if (tb) tb.addEventListener('click', function () {
    var cur = root.getAttribute('data-theme') || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();
