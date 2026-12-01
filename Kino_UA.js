(function () {
    'use strict';
    var sources = [
        { title: 'UAKino', url: 'https://uakino.best/ua/' },
        { title: 'Енеїда', url: 'https://eneyida.tv/' },
        { title: 'UAFix', url: 'https://uafix.net/' }
    ];
    var icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><rect x="2" y="4" width="20" height="16" rx="3" fill="#0057b7"/><path d="M2 12h20v5a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z" fill="#ffd700"/><path d="M10 8l6 4-6 4z" fill="white"/></svg>';
    function openSource(source) {
        try { window.open(source.url, '_blank', 'noopener,noreferrer'); }
        catch (e) { if (Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(source.url); }
    }
    function selectSource() {
        if (!Lampa.Select || typeof Lampa.Select.show !== 'function') return;
        Lampa.Select.show({ title: 'Кіно UA — джерела', items: sources.map(function(s) { return {title:s.title, url:s.url}; }), onSelect:openSource, onBack:function(){ if(Lampa.Controller) Lampa.Controller.toggle('menu'); } });
    }
    function init() {
        if(window.__kinoUAMenuInstalled || !window.Lampa || !Lampa.Menu) return;
        if(typeof Lampa.Menu.addButton === 'function') {
            Lampa.Menu.addButton(icon, 'Кіно UA', selectSource);
        } else if (typeof window.$ === 'function') {
            var menu = window.$('.menu .menu__list').first();
            if (!menu.length) return;
            var item = window.$('<li class="menu__item selector"><div class="menu__ico">'+icon+'</div><div class="menu__text">Кіно UA</div></li>');
            item.on('hover:enter', selectSource);
            menu.append(item);
        } else return;
        window.__kinoUAMenuInstalled = true;
    }
    if(window.appready) init();
    else if(window.Lampa && Lampa.Listener) Lampa.Listener.follow('app', function(e){if(e.type === 'ready') init();});
})();
