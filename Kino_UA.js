
(function () {
    'use strict';

    if (window.kino_ua_plugin_loaded) return;
    window.kino_ua_plugin_loaded = true;

    var sources = [
        { title: 'UAKino', url: 'https://uakino.best/ua/' },
        { title: 'Енеїда', url: 'https://eneyida.tv/' },
        { title: 'UAFix', url: 'https://uafix.net/' }
    ];

    var icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">' +
        '<rect x="2" y="4" width="20" height="16" rx="3" fill="#0057b7"/>' +
        '<path d="M2 12h20v5a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z" fill="#ffd700"/>' +
        '<path d="M10 8l6 4-6 4z" fill="#ffffff"/>' +
        '</svg>';

    function openSource(source) {
        if (!source || !source.url) return;
        window.open(source.url, '_blank');
    }

    function showSources() {
        if (window.Lampa && Lampa.Select &&
            typeof Lampa.Select.show === 'function') {

            Lampa.Select.show({
                title: 'Кіно UA — оберіть джерело',
                items: sources,
                onSelect: function (item) {
                    openSource(item);
                }
            });

        } else if (window.Lampa && Lampa.Noty) {
            Lampa.Noty.show('Не вдалося відкрити список джерел');
        }
    }

    function addMenuItem() {
        var jq = window.$ || window.jQuery;
        if (!jq) return false;

        var menu = jq('.menu .menu__list').eq(0);
        if (!menu.length) return false;

        if (jq('.menu .menu__list .kino-ua-menu-item').length) {
            return true;
        }

        var item = jq(
            '<li class="menu__item selector kino-ua-menu-item">' +
                '<div class="menu__ico">' + icon + '</div>' +
                '<div class="menu__text">Кіно UA</div>' +
            '</li>'
        );

        item.on('hover:enter click', function () {
            showSources();
        });

        menu.append(item);
        return true;
    }

    function init() {
        if (!addMenuItem()) {
            setTimeout(function () {
                addMenuItem();
            }, 1500);
        }
    }

    if (window.appready) {
        init();
    } else if (window.Lampa && Lampa.Listener) {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') {
                init();
            }
        });
    } else {
        window.kino_ua_plugin_loaded = false;
    }

})();
