(function() {
  'use strict';

  // Header reutilizable para el sitio del Museo de Historia de la Biblia.
  // Busca <header id="mhb-header"> y lo rellena con logo, sala, título y subtítulo.
  // Los datos se leen desde window.MHB_HEADER o del propio header si ya tiene contenido.

  var $ = function(id) { return document.getElementById(id); };

  function esc(s) {
    if (!s) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function logoPath() {
    // Si estamos en /leporello/, subimos un nivel.
    var enLeporello = /\/leporello(\/|$)/.test(location.pathname);
    return enLeporello ? '../LOGO_MHB.png' : 'LOGO_MHB.png';
  }

  function render() {
    var header = $('mhb-header');
    if (!header) return;

    var cfg = window.MHB_HEADER || {};

    // Si no hay datos en MHB_HEADER, leemos del propio header lo que ya tuviera
    var sala = cfg.sala || '';
    var titulo = cfg.titulo || '';
    var subtitulo = cfg.subtitulo || '';

    // Tomamos de los elementos existentes si ya están presentes (para páginas generadas)
    var salaEl = header.querySelector('.sala');
    var tituloEl = header.querySelector('h1');
    var subtituloEl = header.querySelector('.siglo');

    if (!sala && salaEl) sala = salaEl.textContent;
    if (!titulo && tituloEl) titulo = tituloEl.textContent;
    if (!subtitulo && subtituloEl) subtitulo = subtituloEl.textContent;

    header.innerHTML =
      '<span class="mhb-logo-wrap"><img class="mhb-logo" src="' + logoPath() + '" alt="Museo de Historia de la Biblia" width="72" height="72"></span>' +
      '<div>' +
        (sala ? '<p class="sala">' + esc(sala) + '</p>' : '') +
        (titulo ? '<h1>' + esc(titulo) + '</h1>' : '') +
        (subtitulo ? '<p class="siglo">' + esc(subtitulo) + '</p>' : '') +
      '</div>';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
