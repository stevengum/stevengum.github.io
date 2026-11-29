// Side navigation: collapsible menu on small screens and current-section highlight.
(function () {
    var nav = document.getElementById('side-nav');
    if (!nav) return;

    var toggle = nav.querySelector('.side-nav-toggle');
    var links = Array.prototype.slice.call(nav.querySelectorAll('.side-nav-list a'));

    // Without this script the list stays visible; with it, small screens get a toggle.
    nav.classList.add('is-collapsible');
    toggle.hidden = false;

    function setOpen(open) {
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', function () {
        setOpen(!nav.classList.contains('is-open'));
    });

    links.forEach(function (link) {
        link.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            setOpen(false);
            toggle.focus();
        }
    });

    // Mark the last section whose top has scrolled past the top quarter of the viewport.
    var sections = links.map(function (link) {
        return document.getElementById(link.hash.slice(1));
    });
    var ticking = false;

    function updateCurrent() {
        ticking = false;
        var line = window.innerHeight * 0.25;
        var current = -1;
        sections.forEach(function (section, i) {
            if (section && section.getBoundingClientRect().top <= line) current = i;
        });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
            current = sections.length - 1;
        }
        links.forEach(function (link, i) {
            if (i === current) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateCurrent);
        }
    }, { passive: true });
    updateCurrent();
})();
