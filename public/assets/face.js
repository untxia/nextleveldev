/* NextLevel Dev — site double face.
   À la première visite, l'écran est déchiré en deux : à gauche la version « Simple » (artisans),
   à droite la version « Tech » (futuriste). Le visiteur choisit, sa moitié glisse et couvre l'écran,
   puis le site apparaît dans ce style. Le choix est gardé ; un bouton dans la barre permet d'en changer. */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var TXT = {
    fr: {
      ask: 'Comment voulez-vous visiter le site ?',
      sK: 'Version simple', sT: 'Clair et rassurant', sP: 'Pour les artisans, commerçants et indépendants : l’essentiel, sans jargon.', sB: 'Entrer côté simple',
      tK: 'Version tech', tT: 'Le côté IA', tP: 'Néons, code et animations : pour ceux qui aiment les nouvelles technologies.', tB: 'Entrer côté tech',
      same: 'Même contenu, mêmes prix : seule l’allure change.', change: 'Changer de style'
    },
    en: {
      ask: 'How would you like to visit the site?',
      sK: 'Simple version', sT: 'Clear and reassuring', sP: 'For tradespeople, shops and freelancers: the essentials, no jargon.', sB: 'Enter the simple side',
      tK: 'Tech version', tT: 'The AI side', tP: 'Neon, code and motion: for people who love new technology.', tB: 'Enter the tech side',
      same: 'Same content, same prices: only the look changes.', change: 'Change style'
    }
  };
  function lang() {
    var l = null;
    try { l = localStorage.getItem('nld-lang'); } catch (e) {}
    return l === 'en' ? 'en' : 'fr';
  }

  function apply(f) {
    root.setAttribute('data-face', f);
    document.querySelectorAll('link[data-face],style[data-face]').forEach(function (el) {
      el.media = el.getAttribute('data-face') === f ? 'all' : 'not all';
    });
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.content = f === 'tech' ? '#08080c' : '#F6F4EF';
    try { localStorage.setItem('nld-face', f); } catch (e) {}
    try { sessionStorage.setItem('nld-face', f); } catch (e) {}
  }

  /* Bord déchiré : une ligne en zigzag irrégulier, la même pour les deux moitiés. */
  function tear(vertical) {
    var pts = [], n = vertical ? 58 : 34, seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var i = 0; i <= n; i++) {
      var along = (i / n) * 100;
      var off = (rnd() - .5) * (i % 4 === 0 ? 30 : i % 2 ? 14 : 8);
      pts.push(vertical
        ? 'calc(var(--split) + ' + off.toFixed(1) + 'px) ' + along.toFixed(2) + '%'
        : along.toFixed(2) + '% calc(var(--split) + ' + off.toFixed(1) + 'px)');
    }
    return pts;
  }
  function clips(vertical) {
    var t = tear(vertical);
    var first = vertical
      ? 'polygon(0 0, ' + t.join(', ') + ', 0 100%)'
      : 'polygon(0 0, 100% 0, ' + t.slice().reverse().join(', ') + ', 0 0)';
    var paper = vertical
      ? 'polygon(0 0, ' + t.map(function (p) { return p.replace('px)', 'px + 7px)'); }).join(', ') + ', 0 100%)'
      : 'polygon(0 0, 100% 0, ' + t.slice().reverse().map(function (p) { return p.replace('px)', 'px + 7px)'); }).join(', ') + ', 0 0)';
    return { first: first, paper: paper };
  }

  var ICON_S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>';
  var ICON_T = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>';
  var CODE = ['const site = build({ ai: true });', 'await deploy("nextleveldev.fr");', 'agent.run({ task: "devis" });', 'git push origin main', 'npm run build', 'SELECT * FROM leads;', 'fetch("/api/ia")', '{ code. build. automate. }'];

  /* Le vrai site, affiché dans chaque moitié avec son style : le visiteur voit ce qu'il va obtenir. */
  function frame(face) {
    var src = location.pathname + location.hash;
    return '<iframe class="fc-frame" data-face-preview="' + face + '" src="' + src.replace(/"/g, '&quot;') +
      '" tabindex="-1" aria-hidden="true" title="" scrolling="no" onload="this.classList.add(\'on\')"></iframe>';
  }

  var box = null;
  function open() {
    if (box) return;
    var t = TXT[lang()];
    var vertical = window.innerWidth >= 760;
    var c = clips(vertical);
    box = document.createElement('div');
    box.className = 'fc ' + (vertical ? 'fc-v' : 'fc-h');
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', t.ask);
    var code = '';
    for (var i = 0; i < 14; i++) code += '<span style="--i:' + i + '">' + CODE[i % CODE.length] + '</span>';
    box.innerHTML =
      '<div class="fc-half fc-t">' + frame('tech') + '<div class="fc-code" aria-hidden="true">' + code + '</div>' +
        '<div class="fc-in"><span class="fc-k">' + ICON_T + t.tK + '</span><b class="fc-h1">' + t.tT + '</b><p>' + t.tP + '</p>' +
        '<button type="button" class="fc-go" data-pick="tech">' + t.tB + ' <i aria-hidden="true">→</i></button></div></div>' +
      '<div class="fc-paper" aria-hidden="true" style="clip-path:' + c.paper + '"></div>' +
      '<div class="fc-half fc-s" style="clip-path:' + c.first + '">' + frame('simple') +
        '<div class="fc-in"><span class="fc-k">' + ICON_S + t.sK + '</span><b class="fc-h1">' + t.sT + '</b><p>' + t.sP + '</p>' +
        '<button type="button" class="fc-go" data-pick="simple">' + t.sB + ' <i aria-hidden="true">→</i></button></div></div>' +
      '<div class="fc-top"><img src="assets/logo-nav.webp" alt="" width="28" height="28"><span>' + t.ask + '</span></div>' +
      '<p class="fc-same">' + t.same + '</p>';
    document.body.appendChild(box);
    root.classList.add('fc-lock');

    var halfS = box.querySelector('.fc-s'), halfT = box.querySelector('.fc-t');
    var canHover = window.matchMedia('(hover: hover)').matches;
    function lean(side) {
      if (box.classList.contains('go')) return;
      box.classList.remove('lean-simple', 'lean-tech');
      if (side) box.classList.add('lean-' + side);
      box.style.setProperty('--split', side === 'simple' ? (vertical ? '74%' : '70%') : side === 'tech' ? (vertical ? '26%' : '30%') : '50%');
    }
    if (canHover) {
      halfS.addEventListener('mouseenter', function () { lean('simple'); });
      halfT.addEventListener('mouseenter', function () { lean('tech'); });
      box.addEventListener('mouseleave', function () { lean(null); });
    }
    box.querySelectorAll('.fc-go').forEach(function (b) {
      b.addEventListener('focus', function () { if (box.dataset.kbd) lean(b.getAttribute('data-pick')); });
    });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pick]');
      if (b) { pick(b.getAttribute('data-pick')); return; }
      var side = e.target.closest('.fc-s') ? 'simple' : e.target.closest('.fc-t') ? 'tech' : null;
      if (!side) return;
      // Ordinateur : un clic sur la moitié valide. Téléphone : le premier appui montre l'aperçu, le second valide.
      if (canHover || box.classList.contains('lean-' + side)) pick(side);
      else lean(side);
    });
    box.addEventListener('keydown', function (e) {
      box.dataset.kbd = '1';
      if (e.key === 'Tab') { // garder le focus dans l'écran de choix
        var bs = box.querySelectorAll('.fc-go'), first = bs[0], last = bs[bs.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    requestAnimationFrame(function () {
      box.classList.add('in');
      var f = box.querySelector('[data-pick="simple"]'); if (f) f.focus({ preventScroll: true });
    });
  }

  function pick(side) {
    if (!box || box.classList.contains('go')) return;
    apply(side);
    if (reduce) { close(); return; }
    box.classList.add('go', 'go-' + side);
    box.style.setProperty('--split', side === 'simple' ? '115%' : '-15%');
    setTimeout(function () { box.classList.add('out'); }, 720);
    setTimeout(close, 1350);
  }

  function close() {
    if (!box) return;
    if (box.parentNode) box.parentNode.removeChild(box);
    box = null;
    root.classList.remove('fc-lock');
    root.removeAttribute('data-choose');
    var btn = document.querySelector('.face-again');
    if (btn) btn.focus({ preventScroll: true });
  }

  if (window.NLD_EMBED) return; // page d'aperçu : ni bouton, ni écran de choix

  /* Petit bouton dans la barre du haut pour rouvrir l'écran de choix */
  document.querySelectorAll('.lang-switch').forEach(function (ls) {
    if (ls.closest('footer')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'face-again';
    var label = TXT[lang()].change;
    b.setAttribute('aria-label', label);
    b.title = label;
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 L10.6 6 L13 9.5 L10.4 13 L12.8 16.6 L11 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><rect x="3" y="4" width="6" height="16" rx="1.5" fill="currentColor" opacity=".35"/><rect x="15" y="4" width="6" height="16" rx="1.5" fill="currentColor"/></svg><span>' + label + '</span>';
    b.addEventListener('click', open);
    ls.parentNode.insertBefore(b, ls);
  });

  if (root.hasAttribute('data-choose')) open();
})();
