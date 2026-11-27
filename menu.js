// Star menu: turns the header links into a drop-down opened by a star in the top right.
// Links come from each page's own <nav>, so edit them there. Without JavaScript the normal links show.
(function () {
    var nav = document.querySelector('header nav');
    if (!nav) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
    if (!links.length) return;

    var css = document.createElement('style');
    css.textContent =
        'header .header-content{flex-direction:row!important;align-items:center!important;gap:12px!important}' +
        '.sm{position:relative;display:flex;align-items:center}' +
        '.sm-btn{width:44px;height:44px;border:0;border-radius:50%;background:transparent;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent}' +
        '.sm-btn:hover{background:rgba(155,153,242,.14)}' +
        '.sm-btn:focus-visible{outline:2px solid #6f6de0;outline-offset:2px}' +
        '.sm-btn svg{width:26px;height:26px;fill:#9b99f2;transition:transform .35s ease}' +
        '.sm.open .sm-btn svg{transform:rotate(90deg) scale(1.08)}' +
        '.sm-panel{position:absolute;right:0;top:calc(100% + 6px);min-width:200px;background:#fff;border:1px solid #e3e6e0;border-radius:14px;box-shadow:0 12px 32px rgba(30,40,30,.16);padding:6px;display:none;z-index:80}' +
        '.sm.open .sm-panel{display:block}' +
        '.sm-panel a{display:flex;align-items:center;min-height:46px;padding:0 14px;border-radius:10px;color:#2d3a2d;text-decoration:none;font-size:1rem}' +
        '.sm-panel a:hover,.sm-panel a:focus-visible{background:#f1f6ea;color:#2f5a1e;outline:none}' +
        '.sm-panel a.sm-cta{background:#b6d38a;color:#1f2a14;font-weight:600;margin-top:4px;justify-content:center}' +
        '.sm-panel a.sm-cta:hover{background:#a8c97a}' +
        '@media (prefers-reduced-motion:reduce){.sm-btn svg{transition:none}}';
    document.head.appendChild(css);

    var wrap = document.createElement('div');
    wrap.className = 'sm';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sm-btn';
    btn.setAttribute('aria-label', 'Menu');
    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5z"/></svg>';
    var panel = document.createElement('div');
    panel.className = 'sm-panel';
    panel.id = 'sm-panel';
    btn.setAttribute('aria-controls', 'sm-panel');

    links.forEach(function (a) {
        var c = a.cloneNode(true);
        c.removeAttribute('class');
        if (/résumé|resume/i.test(c.textContent) || /resume\.pdf/.test(c.getAttribute('href') || '')) c.className = 'sm-cta';
        panel.appendChild(c);
    });

    wrap.appendChild(btn);
    wrap.appendChild(panel);
    nav.replaceChildren(wrap);

    function set(open) {
        wrap.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!wrap.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
})();
