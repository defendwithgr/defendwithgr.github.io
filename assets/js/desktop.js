// Desktop home screen.
// - Icons: single click selects, double-click (or Enter) opens the window.
//   On touch screens a single tap opens it.
// - Windows: drag by title bar, minimize, maximize, close; taskbar lists open windows.
// - Links inside a window that point at another desktop page open that page's window.
// Without JavaScript the icons are ordinary links to each page.
(function () {
  'use strict';

  var icons = Array.prototype.slice.call(document.querySelectorAll('.icon[data-win]'));
  var windows = Array.prototype.slice.call(document.querySelectorAll('.window'));
  var taskbar = document.getElementById('taskbar-items');
  var small = window.matchMedia('(max-width: 700px)');
  var touch = window.matchMedia('(hover: none)');
  var taskButtons = {};
  var zTop = 10;
  var cascade = 0;

  // Map each page URL to its window, so in-window links can open windows.
  var byUrl = {};
  windows.forEach(function (w) { byUrl[normalize(w.getAttribute('data-url'))] = w; });

  function normalize(path) {
    if (!path) { return ''; }
    path = path.split('#')[0].split('?')[0];
    if (path.length > 1 && path.charAt(path.length - 1) === '/') { path = path.slice(0, -1); }
    return path;
  }

  // ---------- Icons ----------
  function select(icon) {
    icons.forEach(function (i) { i.classList.toggle('is-selected', i === icon); });
  }

  icons.forEach(function (icon) {
    var win = document.getElementById(icon.getAttribute('data-win'));
    icon.addEventListener('click', function (e) {
      e.preventDefault();
      select(icon);
      // Keyboard activation (Enter) reports detail 0; touch screens open on one tap.
      if (e.detail === 0 || touch.matches) { openWindow(win); }
    });
    icon.addEventListener('dblclick', function (e) {
      e.preventDefault();
      openWindow(win);
    });
  });

  // Clicking empty desktop clears the selection.
  document.addEventListener('pointerdown', function (e) {
    if (!e.target.closest('.icon') && !e.target.closest('.window') && !e.target.closest('.taskbar')) {
      select(null);
    }
  });

  // ---------- Windows ----------
  function focusWindow(win) {
    windows.forEach(function (w) { w.classList.toggle('is-active', w === win); });
    win.style.zIndex = ++zTop;
    Object.keys(taskButtons).forEach(function (id) {
      taskButtons[id].classList.toggle('is-active', id === win.id && !win.hidden);
    });
  }

  function taskFor(win) {
    if (!taskButtons[win.id]) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'task';
      btn.textContent = win.querySelector('.title').textContent;
      btn.addEventListener('click', function () {
        if (win.hidden) { show(win); }
        else if (win.classList.contains('is-active')) { minimize(win); }
        else { focusWindow(win); }
      });
      taskbar.appendChild(btn);
      taskButtons[win.id] = btn;
    }
  }

  function show(win) {
    win.hidden = false;
    taskFor(win);
    focusWindow(win);
  }

  function openWindow(win) {
    if (!win) { return; }
    var wasClosed = !taskButtons[win.id];
    if (wasClosed && !small.matches) {
      var offset = (cascade++ % 6) * 28;
      win.style.top = (40 + offset) + 'px';
      win.style.left = (150 + offset) + 'px';
    }
    show(win);
    if (wasClosed) { win.querySelector('.window-body').scrollTop = 0; }
    var closeBtn = win.querySelector('.ctl.close');
    if (closeBtn) { closeBtn.focus({ preventScroll: true }); }
  }

  function minimize(win) {
    win.hidden = true;
    win.classList.remove('is-active');
    if (taskButtons[win.id]) { taskButtons[win.id].classList.remove('is-active'); }
  }

  function closeWindow(win) {
    minimize(win);
    win.classList.remove('is-max');
    if (taskButtons[win.id]) {
      taskButtons[win.id].remove();
      delete taskButtons[win.id];
    }
  }

  windows.forEach(function (win) {
    win.addEventListener('pointerdown', function () { focusWindow(win); });
    win.querySelector('.ctl.min').addEventListener('click', function () { minimize(win); });
    win.querySelector('.ctl.max').addEventListener('click', function () { win.classList.toggle('is-max'); });
    win.querySelector('.ctl.close').addEventListener('click', function () { closeWindow(win); });

    // Links to other desktop pages open their window instead of leaving the desktop.
    win.querySelector('.window-body').addEventListener('click', function (e) {
      var a = e.target.closest('a[href]');
      if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) { return; }
      var url;
      try { url = new URL(a.getAttribute('href'), window.location.href); } catch (err) { return; }
      if (url.origin !== window.location.origin) { return; }
      var target = byUrl[normalize(url.pathname)];
      if (target) { e.preventDefault(); openWindow(target); }
    });

    // Drag by the title bar (not on phones, where windows are full screen).
    var bar = win.querySelector('.titlebar');
    var drag = null;
    bar.addEventListener('pointerdown', function (e) {
      if (small.matches || win.classList.contains('is-max') || e.target.closest('.ctl')) { return; }
      var r = win.getBoundingClientRect();
      drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener('pointermove', function (e) {
      if (!drag) { return; }
      var left = Math.min(Math.max(e.clientX - drag.dx, 80 - win.offsetWidth), window.innerWidth - 80);
      var top = Math.min(Math.max(e.clientY - drag.dy, 0), window.innerHeight - 90);
      win.style.left = left + 'px';
      win.style.top = top + 'px';
    });
    var stop = function () { drag = null; };
    bar.addEventListener('pointerup', stop);
    bar.addEventListener('pointercancel', stop);
    bar.addEventListener('dblclick', function (e) {
      if (!small.matches && !e.target.closest('.ctl')) { win.classList.toggle('is-max'); }
    });
  });

  // Escape closes the front window.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') { return; }
    var active = windows.filter(function (w) { return !w.hidden && w.classList.contains('is-active'); })[0];
    if (active) { closeWindow(active); }
  });

  // Open a window from the address, e.g. /#whoami
  if (window.location.hash) {
    var fromHash = document.getElementById('win-' + window.location.hash.slice(1));
    if (fromHash) { openWindow(fromHash); }
  }

  // ---------- Clock ----------
  var clock = document.getElementById('clock');
  function tick() {
    if (clock) { clock.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
  }
  tick();
  setInterval(tick, 30000);
})();
