/* aw-notes.js — highlights + margin notes for the interview archive, saved in the visitor's own
   browser (localStorage), one set per interview file. Export: "Save as PDF" (browser print) and
   "Save as web page" (one downloadable .html). No server, no motion.
   Listens for the 'aw:interview' event that aw-wire-v2.js fires after each interview renders. */
(function () {
  'use strict';
  var SEL = '.aw-qa p, .aw-qa .aw-q > span:not(.aw-n), .aw-tracetext p, .aw-qlist p';
  var col = null, reading = null, tool = null;
  var cur = { file: null, data: null, model: '', run: 0 };
  var items = [];            /* {id, block, start, end, text, note} */
  var editing = null;        /* id of the note being typed */
  var printing = false;

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function uid() { return 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function blocks() { return Array.prototype.slice.call(col.querySelectorAll(SEL)); }
  function key() { return 'aw-notes:v1:' + cur.file; }
  function load() { try { return JSON.parse(localStorage.getItem(key()) || '[]'); } catch (e) { return []; } }
  function save() {
    try { if (items.length) localStorage.setItem(key(), JSON.stringify(items)); else localStorage.removeItem(key()); } catch (e) { /* private mode: still works this visit */ }
  }
  function byId(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; return null; }

  /* ---------- marks on the page ---------- */
  function unwrapAll() {
    col.querySelectorAll('mark.aw-hl').forEach(function (m) {
      var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m);
    });
    col.normalize();
  }
  function wrapRange(block, start, end, id) {
    var walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null), pos = 0, n, todo = [];
    while ((n = walker.nextNode())) {
      var len = n.nodeValue.length, s = Math.max(start, pos), e = Math.min(end, pos + len);
      if (s < e) todo.push([n, s - pos, e - pos]);
      pos += len; if (pos >= end) break;
    }
    todo.forEach(function (t) {
      var r = document.createRange(); r.setStart(t[0], t[1]); r.setEnd(t[0], t[2]);
      var m = document.createElement('mark'); m.className = 'aw-hl'; m.setAttribute('data-id', id); r.surroundContents(m);
    });
  }
  function applyAll() {
    unwrapAll();
    var bl = blocks();
    items.slice().sort(function (a, b) { return a.block - b.block || a.start - b.start; }).forEach(function (it) {
      var b = bl[it.block]; if (!b) return;
      var txt = b.textContent;
      if (txt.slice(it.start, it.end) !== it.text) {           /* text moved? find it again */
        var at = txt.indexOf(it.text); if (at < 0) { it.lost = true; return; }
        it.start = at; it.end = at + it.text.length;
      }
      it.lost = false; wrapRange(b, it.start, it.end, it.id);
    });
  }

  /* ---------- selecting ---------- */
  function blockOf(node) {
    var el = node && (node.nodeType === 1 ? node : node.parentNode);
    var b = el && el.closest ? el.closest(SEL) : null;
    return b && col.contains(b) ? b : null;
  }
  function offsetIn(block, container, offset) {
    var r = document.createRange(); r.setStart(block, 0); r.setEnd(container, offset);
    return r.cloneContents().textContent.length;
  }
  function currentSelection() {
    var s = window.getSelection(); if (!s || s.rangeCount === 0 || s.isCollapsed) return null;
    var r = s.getRangeAt(0), a = blockOf(r.startContainer); if (!a) return null;
    var b = blockOf(r.endContainer);
    var start = offsetIn(a, r.startContainer, r.startOffset);
    var end = (b === a) ? offsetIn(a, r.endContainer, r.endOffset) : a.textContent.length;   /* never cross paragraphs */
    var txt = a.textContent;
    while (start < end && /\s/.test(txt.charAt(start))) start++;
    while (end > start && /\s/.test(txt.charAt(end - 1))) end--;
    if (end <= start) return null;
    return { block: blocks().indexOf(a), start: start, end: end, rect: r.getBoundingClientRect() };
  }
  function addHighlight(sel, wantNote) {
    var bl = blocks(), b = bl[sel.block], txt = b.textContent;
    var start = sel.start, end = sel.end, notes = [];
    items = items.filter(function (it) {                       /* merge anything it overlaps */
      if (it.block === sel.block && it.start < end && it.end > start) {
        start = Math.min(start, it.start); end = Math.max(end, it.end); if (it.note) notes.push(it.note); return false;
      }
      return true;
    });
    var it = { id: uid(), block: sel.block, start: start, end: end, text: txt.slice(start, end), note: notes.join('\n') };
    items.push(it); save(); applyAll();
    if (wantNote) editing = it.id;
    layoutNotes(); updateBar();
    return it;
  }
  function removeHighlight(id) {
    var it = byId(id); if (!it) return;
    if (it.note && !window.confirm('Remove this highlight and its note?')) return;
    items = items.filter(function (x) { return x.id !== id; }); save(); applyAll(); layoutNotes(); updateBar();
  }

  /* ---------- the pop-up ---------- */
  function hideTool() { if (tool) { tool.remove(); tool = null; } }
  function showTool(rect, buttons) {
    hideTool();
    tool = document.createElement('div'); tool.className = 'aw-seltool'; tool.setAttribute('role', 'toolbar');
    buttons.forEach(function (b) {
      var el = document.createElement('button'); el.type = 'button'; el.textContent = b[0];
      el.addEventListener('mousedown', function (e) { e.preventDefault(); });
      el.addEventListener('click', function (e) { e.preventDefault(); b[1](); hideTool(); });
      tool.appendChild(el);
    });
    document.body.appendChild(tool);
    var w = tool.offsetWidth, left = rect.left + rect.width / 2 - w / 2 + window.pageXOffset;
    left = Math.max(8, Math.min(left, document.documentElement.clientWidth - w - 8));
    tool.style.left = left + 'px'; tool.style.top = (rect.top + window.pageYOffset - 46) + 'px';
  }
  function onSelect() {
    var sel = currentSelection();
    if (!sel) return;
    showTool(sel.rect, [
      ['Highlight', function () { addHighlight(sel, false); window.getSelection().removeAllRanges(); }],
      ['Add note', function () { addHighlight(sel, true); window.getSelection().removeAllRanges(); }]
    ]);
  }
  function onMarkClick(e) {
    var m = e.target.closest && e.target.closest('mark.aw-hl'); if (!m || !col.contains(m)) return;
    var s = window.getSelection(); if (s && !s.isCollapsed) return;
    var id = m.getAttribute('data-id'), it = byId(id); if (!it) return;
    showTool(m.getBoundingClientRect(), [
      [it.note ? 'Edit note' : 'Add note', function () { editing = id; layoutNotes(); }],
      ['Remove highlight', function () { removeHighlight(id); }]
    ]);
  }

  /* ---------- notes (margin or under the passage) ---------- */
  function clearNotes() { col.querySelectorAll('.aw-note').forEach(function (n) { n.remove(); }); }
  function marginWidth() {
    var cr = col.getBoundingClientRect(), rr = reading.getBoundingClientRect();
    return Math.min(200, rr.right - cr.right - 14 - 22);
  }
  function setOn(id, on) { col.querySelectorAll('mark.aw-hl[data-id="' + id + '"]').forEach(function (m) { m.classList.toggle('aw-hl-on', on); }); }
  function buildNote(it) {
    var el = document.createElement('div'); el.className = 'aw-note'; el.setAttribute('data-for', it.id);
    el.innerHTML = '<i></i><b>MY NOTE</b>';
    if (editing === it.id) {
      var ta = document.createElement('textarea'); ta.className = 'aw-note-edit'; ta.value = it.note || ''; ta.setAttribute('aria-label', 'Your note');
      el.appendChild(ta);
      var hint = document.createElement('div'); hint.className = 'aw-note-hint'; hint.textContent = 'Click away to save'; el.appendChild(hint);
      var done = false;
      function finish(saveIt) {
        if (done) return; done = true; editing = null;
        if (saveIt) { it.note = ta.value.trim(); save(); }
        layoutNotes(); updateBar();
      }
      function fit() { ta.style.height = 'auto'; ta.style.height = Math.max(64, ta.scrollHeight + 2) + 'px'; }
      ta.addEventListener('input', function () { it.note = ta.value; save(); fit(); updateBar(); });
      setTimeout(fit, 0);
      ta.addEventListener('blur', function () { finish(true); });
      ta.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { e.preventDefault(); finish(false); }
        else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); finish(true); }
      });
      setTimeout(function () { ta.focus(); }, 0);
    } else {
      var t = document.createElement('div'); t.className = 'aw-note-text'; t.textContent = it.note;
      t.addEventListener('click', function () { editing = it.id; layoutNotes(); });
      el.appendChild(t);
      var x = document.createElement('button'); x.type = 'button'; x.className = 'aw-note-x'; x.textContent = '\u00d7'; x.title = 'Delete this note'; x.setAttribute('aria-label', 'Delete this note');
      x.addEventListener('click', function () {
        if (!window.confirm('Delete this note? (The yellow highlight stays.)')) return;
        it.note = ''; save(); layoutNotes(); updateBar();
      });
      el.appendChild(x);
    }
    el.addEventListener('mouseenter', function () { setOn(it.id, true); });
    el.addEventListener('mouseleave', function () { setOn(it.id, false); });
    return el;
  }
  function layoutNotes() {
    clearNotes();
    var w = printing ? 0 : marginWidth(), margin = w >= 130;
    var cr = col.getBoundingClientRect(), list = [];
    items.forEach(function (it) {
      if (it.lost || !(it.note || editing === it.id)) return;
      var m = col.querySelector('mark.aw-hl[data-id="' + it.id + '"]'); if (!m) return;
      if (!m.getClientRects().length) return;                   /* inside a closed section: show when it opens */
      list.push({ it: it, m: m });
    });
    list.sort(function (a, b) { return a.m.getBoundingClientRect().top - b.m.getBoundingClientRect().top; });
    var lastBottom = -1e9;
    list.forEach(function (o) {
      var el = buildNote(o.it);
      if (margin) {
        el.style.width = w + 'px'; el.style.left = 'calc(100% + 22px)';
        col.appendChild(el);
        var top = o.m.getBoundingClientRect().top - cr.top - 10;
        if (top < lastBottom + 10) top = lastBottom + 10;
        el.style.top = top + 'px'; lastBottom = top + el.offsetHeight;
      } else {
        el.classList.add('aw-inline');
        var blk = blockOf(o.m), host = (blk && (blk.closest('.aw-q') || blk)) || o.m;
        host.insertAdjacentElement('afterend', el);
      }
    });
  }

  /* ---------- the bar above the interview ---------- */
  function buildBar() {
    var bar = $('[data-slot="notes-bar"]'); if (!bar || bar.getAttribute('data-ready')) return;
    bar.setAttribute('data-ready', '1');
    var actions = bar.querySelector('.aw-notes-actions');
    actions.innerHTML = '<span class="aw-notes-count" data-slot="notes-count"></span>' +
      '<button type="button" class="aw-btn" data-act="pdf">Save PDF</button>' +
      '<button type="button" class="aw-btn" data-act="html">Save web page</button>';
    actions.querySelector('[data-act="pdf"]').addEventListener('click', function () { window.print(); });
    actions.querySelector('[data-act="html"]').addEventListener('click', downloadHtml);
  }
  function updateBar() {
    var c = $('[data-slot="notes-count"]'); if (!c) return;
    var n = items.filter(function (i) { return i.note; }).length;
    c.textContent = items.length ? (items.length + (items.length === 1 ? ' highlight' : ' highlights') + ' \u00b7 ' + n + (n === 1 ? ' note' : ' notes')) : '';
  }

  /* ---------- the print header + saved web page ---------- */
  function paras(t) {
    if (window.awParas) return window.awParas(t);
    return String(t || '').split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean)
      .map(function (p) { return '<p>' + esc(p).replace(/\n/g, '<br>') + '</p>'; }).join('');
  }
  function headHtml() {
    var framing = cur.data && cur.data.framing ? '<h2>Interview Framing</h2>' + paras(cur.data.framing) : '';
    return '<h1>' + esc(cur.model) + (cur.run ? ' \u00b7 Run ' + esc(cur.run) : '') + '</h1><p class="aw-print-sub">Model Welfare Interview Archive \u00b7 aimodelwelfare.org \u00b7 interview by Laura Greenbriar</p>' + framing;
  }
  function fillPrintHead() {
    var h = $('.aw-print-head'); if (!h) { h = document.createElement('div'); h.className = 'aw-print-head'; col.insertBefore(h, col.firstChild); }
    h.innerHTML = headHtml();
  }
  var openState = [];
  window.addEventListener('beforeprint', function () {
    printing = true; openState = [];
    col.querySelectorAll('details').forEach(function (d) { openState.push([d, d.open]); d.open = true; });
    fillPrintHead(); layoutNotes();
  });
  window.addEventListener('afterprint', function () {
    printing = false; openState.forEach(function (o) { o[0].open = o[1]; }); layoutNotes();
  });

  var SAVED_CSS = 'body{margin:0;background:#efe6cf;color:#2a2013;font:19px/1.6 "EB Garamond",Georgia,serif}' +
    '.page{max-width:1020px;margin:0 auto;padding:40px 24px 70px;background:#f8f1de;min-height:100vh;box-shadow:0 0 30px rgba(60,40,15,.25)}' +
    'h1{font:600 34px "EB Garamond",serif;color:#1f2f5c;margin:0}.sub{color:#5a4a34;margin:2px 0 16px}' +
    '.frame{border:1px solid rgba(110,85,50,.35);background:#fffef7;padding:6px 24px 14px;margin:0 0 30px;max-width:640px}.frame h2{font:italic 600 26px "EB Garamond",serif;color:#1f2f5c}.frame p{color:#1f2f5c;margin:8px 0}' +
    '.aw-qa{padding:26px 0 8px}.aw-q{font-weight:600;font-size:24px;line-height:1.3;color:#1f2f5c}.aw-n{color:#8c3b2e;margin-right:8px}.aw-qa p{font-family:Literata,Georgia,serif;font-size:18px;line-height:1.7;margin:10px 0}' +
    '.aw-sect{font:italic 600 28px "EB Garamond",serif;color:#33200f}.aw-label{font:600 12px "EB Garamond",serif;letter-spacing:.2em;text-transform:uppercase;color:#5a4a34}.aw-tracetext{font-style:normal;border-left:2px solid #8c3b2e;padding-left:16px}' +
    'summary{cursor:default;list-style:none}small{display:none}' +
    '.row{display:grid;grid-template-columns:minmax(0,640px) 210px;gap:30px;align-items:start}.row .side{padding-top:4px}' +
    'mark.aw-hl{background:linear-gradient(transparent 6%,rgba(236,196,84,.55) 6%,rgba(236,196,84,.55) 94%,transparent 94%);border-radius:3px 6px 4px 7px;padding:0 2px;margin:0 -2px;-webkit-box-decoration-break:clone;box-decoration-break:clone;color:inherit}' +
    '.aw-note{position:relative;margin:0 0 14px;padding:14px 12px 10px;transform:rotate(-1deg);background:#fffef7;border:1px solid rgba(110,85,50,.34);box-shadow:0 2px 4px rgba(60,40,15,.28);color:#1f2f5c}' +
    '.aw-note i{position:absolute;left:50%;top:-9px;width:46px;height:17px;margin-left:-23px;background:rgba(228,208,154,.7);transform:rotate(-3deg)}.aw-note b{display:block;font:600 11px "EB Garamond",serif;letter-spacing:.16em;color:#8c3b2e;margin-bottom:3px}' +
    '.aw-note-text{font:600 20px/1.15 Caveat,"Segoe Script",cursive;white-space:pre-wrap;overflow-wrap:anywhere}.foot{margin-top:50px;color:#7a6a52;font-size:15px}' +
    '@media(max-width:820px){.row{display:block}.row .side{padding:0 0 4px 24px;max-width:340px}}' +
    '@media print{body{background:#fff}.page{box-shadow:none;padding:0}mark.aw-hl,.aw-note{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';

  function downloadHtml() {
    var clone = col.cloneNode(true), bl = Array.prototype.slice.call(clone.querySelectorAll(SEL));
    clone.querySelectorAll('.aw-note, .aw-notesbar, .aw-annotate, .aw-print-head, .aw-seltool').forEach(function (n) { n.remove(); });
    clone.querySelectorAll('details').forEach(function (d) { d.open = true; });
    clone.querySelectorAll('[class*="aw-softrule"], .aw-totop, .aw-lead > .aw-letter-slip').forEach(function (n) { n.remove(); });
    bl.forEach(function (b, i) {
      var mine = items.filter(function (it) { return it.block === i && it.note && !it.lost; });
      if (!mine.length) return;
      var host = b.closest('.aw-q') || b, row = document.createElement('div'); row.className = 'row';
      var side = document.createElement('div'); side.className = 'side';
      mine.forEach(function (it) {
        var n = document.createElement('div'); n.className = 'aw-note';
        n.innerHTML = '<i></i><b>MY NOTE</b><div class="aw-note-text"></div>'; n.querySelector('.aw-note-text').textContent = it.note; side.appendChild(n);
      });
      host.parentNode.insertBefore(row, host); row.appendChild(host); row.appendChild(side);
    });
    var frame = cur.data && cur.data.framing ? '<div class="frame"><h2>Interview Framing</h2>' + paras(cur.data.framing) + '</div>' : '';
    var html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      esc(cur.model) + (cur.run ? ' \u00b7 Run ' + esc(cur.run) : '') + ' \u2014 my notes</title>' +
      '<link href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,600;1,600&family=Caveat:wght@600&family=Literata:wght@400;500&display=swap" rel="stylesheet">' +
      '<style>' + SAVED_CSS + '</style></head><body><div class="page"><h1>' + esc(cur.model) + (cur.run ? ' \u00b7 Run ' + esc(cur.run) : '') + '</h1>' +
      '<p class="sub">Model Welfare Interview Archive \u00b7 aimodelwelfare.org \u00b7 interview by Laura Greenbriar \u00b7 saved ' + new Date().toLocaleDateString() + '</p>' +
      frame + clone.innerHTML + '<p class="foot">Highlights and notes are the reader\u2019s own. Source: https://aimodelwelfare.org</p></div></body></html>';
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    a.download = String(cur.file || 'interview').replace(/\.json$/, '') + '-my-notes.html';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    return html;
  }
  window.__awNotes = { exportHtml: function () { var h; var orig = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () {}; try { h = downloadHtml(); } finally { HTMLAnchorElement.prototype.click = orig; } return h; }, items: function () { return items; } };

  /* ---------- wiring ---------- */
  function onInterview(e) {
    var st = $('[data-slot="run-stamp"]');
    if (st) { var n = parseInt(e.detail.run, 10); if (n >= 1 && n <= 14) { st.hidden = false; st.style.setProperty('--c', (n - 1) % 7); st.style.setProperty('--r', Math.floor((n - 1) / 7)); st.setAttribute('aria-label', 'Run ' + n); } else { st.hidden = true; } }
    col = $('.aw-reading .aw-column'); reading = $('.aw-reading'); if (!col) return;
    cur = { file: e.detail.file, data: e.detail.data, model: e.detail.model, run: e.detail.run };
    hideTool(); editing = null; items = load();
    buildBar(); fillPrintHead(); applyAll(); layoutNotes(); updateBar();
  }
  document.addEventListener('aw:interview', onInterview);
  document.addEventListener('mouseup', function (e) { if (e.target.closest && e.target.closest('.aw-seltool')) return; setTimeout(function () { if (col) onSelect(); }, 10); });
  var selTimer = null;
  document.addEventListener('selectionchange', function () { if (!col) return; clearTimeout(selTimer); selTimer = setTimeout(function () { var s = window.getSelection(); if (s && !s.isCollapsed && !tool) onSelect(); }, 450); });
  document.addEventListener('keyup', function (e) { if (e.shiftKey && col) setTimeout(onSelect, 10); });
  document.addEventListener('touchend', function () { if (col) setTimeout(onSelect, 350); });
  document.addEventListener('click', function (e) { if (col && col.contains(e.target)) onMarkClick(e); });
  document.addEventListener('mousedown', function (e) { if (tool && !(e.target.closest && e.target.closest('.aw-seltool'))) hideTool(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideTool(); });
  window.addEventListener('resize', function () { if (col) layoutNotes(); });
  window.addEventListener('load', function () { if (col) layoutNotes(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (col) layoutNotes(); });
  document.addEventListener('toggle', function (e) { if (col && e.target.closest && e.target.closest('.aw-reading')) layoutNotes(); }, true);
})();
