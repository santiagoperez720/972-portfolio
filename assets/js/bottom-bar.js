/* =========================================================
   Parker Schmidt — Bottom Bar Injector
   Drop a <div id="bottom-bar-mount"></div> in any page, then
   include this script. It writes the bottom bar and ticks
   the Idaho time once per second.
   ========================================================= */
(function () {
  var html =
    '<div id="bottom-bar">' +
      '<div class="bb-l">Desliza para navegar</div>' +
      '<div class="bb-c">' +
        '<span class="bb-c-desktop">' +
          '<a href="legal.html">Información legal</a> — ' +
          '<span>Santiago Pérez Own Design 972 Studio</span>' +
        '</span>' +
        '<span class="bb-c-mobile">Santiago Pérez Own Design 972 Studio</span>' +
      '</div>' +
      '<div class="bb-r">' +
        '<span class="bb-r-desktop">&copy; 2026</span>' +
        '<a class="bb-r-mobile" href="legal.html">Información legal</a>' +
      '</div>' +
    '</div>';

  var mount = document.getElementById('bottom-bar-mount');
  if (mount) {
    mount.outerHTML = html;
  } else {
    document.body.insertAdjacentHTML('beforeend', html);
  }

})();
