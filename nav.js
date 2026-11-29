// Jacksonville Pressure Wash — navigation menus
// Close any open navigation dropdown when the visitor clicks outside the
// navigation bar or presses Escape. Only menus inside .main-nav are closed;
// FAQ sections on the page are left alone.
(function () {
  var nav = document.querySelector('.main-nav');
  if (!nav) return;
  function closeMenus() {
    var open = nav.querySelectorAll('details[open]');
    for (var i = 0; i < open.length; i++) {
      open[i].removeAttribute('open');
    }
  }
  document.addEventListener('click', function (event) {
    if (!nav.contains(event.target)) {
      closeMenus();
    }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenus();
    }
  });
})();
