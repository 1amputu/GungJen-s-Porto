// script.js — tema, menu layar penuh, lightbox sertifikat
document.addEventListener('DOMContentLoaded', function () {
    var root = document.documentElement;

    /* ----- Tema terang/gelap ----- */
    var toggle = document.querySelector('.theme-toggle');
    function paintToggle() {
        if (!toggle) return;
        var dark = root.getAttribute('data-theme') === 'dark';
        toggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
        toggle.textContent = dark ? 'Light mode' : 'Dark mode';
    }
    if (toggle) {
        toggle.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) {}
            paintToggle();
        });
        paintToggle();
    }

    /* ----- Menu layar penuh ----- */
    var menu = document.getElementById('menu');
    var openBtn = document.querySelector('.menu-btn');
    var closeBtn = document.querySelector('.menu-close');
    function setMenu(open, moveFocus) {
        if (!menu) return;
        menu.classList.toggle('open', open);
        menu.setAttribute('aria-hidden', open ? 'false' : 'true');
        openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
        if (moveFocus) (open ? closeBtn : openBtn).focus();
    }
    if (menu && openBtn && closeBtn) {
        openBtn.addEventListener('click', function () { setMenu(true, true); });
        closeBtn.addEventListener('click', function () { setMenu(false, true); });
        menu.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false, false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menu.classList.contains('open')) setMenu(false, true);
        });
    }

    /* ----- Lightbox sertifikat ----- */
    var box = document.getElementById('lightbox');
    if (box && typeof box.showModal === 'function') {
        var img = box.querySelector('img');
        var cap = box.querySelector('figcaption');
        document.querySelectorAll('[data-lightbox]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                img.src = btn.getAttribute('data-src');
                img.alt = btn.getAttribute('data-caption') || '';
                cap.textContent = btn.getAttribute('data-caption') || '';
                box.showModal();
            });
        });
        box.querySelector('.lightbox-close').addEventListener('click', function () { box.close(); });
        // Klik di luar gambar menutup pratinjau
        box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    }

    /* ----- Kembali ke atas ----- */
    document.querySelectorAll('[data-top]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
});
