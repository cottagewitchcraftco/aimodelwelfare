/* aw-md.js — turns the models' plain-text markdown into normal formatting:
   **bold** and *italic* become real bold/italic, and lines starting with "- " become bulleted lines.
   Everything is escaped first, so nothing a model wrote can inject markup. Each bullet is its own <p class="aw-li">
   so highlighting and notes keep working paragraph by paragraph. */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function inline(s) {                       /* s is already escaped */
    s = s.replace(/\*\*([^*\s](?:[^*]*?[^*\s])?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*\w])\*([^*\s](?:[^*\n]*?[^*\s])?)\*(?![*\w])/g, '$1<em>$2</em>');
    return s;
  }
  window.awParas = function (text) {
    return String(text || '').split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean).map(function (para) {
      var out = '', buf = [];
      function flush() { if (buf.length) { out += '<p>' + buf.map(function (l) { return inline(esc(l)); }).join('<br>') + '</p>'; buf = []; } }
      para.split('\n').forEach(function (line) {
        var m = line.match(/^\s*[-\u2022]\s+(.*)$/);
        if (m) { flush(); out += '<p class="aw-li">' + inline(esc(m[1])) + '</p>'; }
        else buf.push(line);
      });
      flush();
      return out;
    }).join('');
  };
})();
