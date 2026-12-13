(function () {
    'use strict';

    /* ---------- Récupération de la configuration ---------- */
    const config = Object.assign(
        { autoplay: true, delay: 4000, pauseOnHover: true, images: [] },
        window.CAROUSEL_CONFIG || {}
    );

    if (!Array.isArray(config.images) || config.images.length === 0) {
        console.warn('[carousel] Aucune image définie dans js/config.js');
        return;
    }

    /* ---------- Éléments du DOM ---------- */
    const carousel       = document.querySelector('.carousel');
    const slidesContainer = carousel.querySelector('.slides');
    const dotsContainer   = carousel.querySelector('.dots');
    const prevBtn         = carousel.querySelector('.prev');
    const nextBtn         = carousel.querySelector('.next');
    const toggleBtn       = carousel.querySelector('.toggle');
    const statusEl        = carousel.querySelector('#status');

    /* ---------- État ---------- */
    let index = 0;
    let timerId = null;
    let isPlaying = config.autoplay;

    const prefersReducedMotion =
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Construction des slides ---------- */
    config.images.forEach((img, i) => {
        const slide = document.createElement('div');
        slide.className = 'slide';
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', 'diapositive');
        slide.setAttribute('aria-label', `${i + 1} sur ${config.images.length}`);

        const imageEl = document.createElement('img');
        imageEl.src = img.src;
        imageEl.alt = img.alt || '';
        imageEl.loading = i === 0 ? 'eager' : 'lazy';
        imageEl.decoding = 'async';
        imageEl.draggable = false;

        slide.appendChild(imageEl);
        slidesContainer.appendChild(slide);
    });

    /* ---------- Construction des dots ---------- */
    config.images.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Aller à l'image ${i + 1}`);
        dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
            showSlide(i);
            restartTimer();
        });
        dotsContainer.appendChild(dot);
    });

    const slides = slidesContainer.querySelectorAll('.slide');
    const dots   = dotsContainer.querySelectorAll('.dot');

    /* ---------- Navigation ---------- */
    function showSlide(i) {
        index = (i + slides.length) % slides.length;
        slidesContainer.style.transform = `translateX(-${index * 100}%)`;

        dots.forEach((d, k) =>
            d.setAttribute('aria-selected', k === index ? 'true' : 'false')
        );

        statusEl.textContent = `Image ${index + 1} sur ${slides.length}`;
    }

    const next = () => showSlide(index + 1);
    const prev = () => showSlide(index - 1);

    /* ---------- Autoplay ---------- */
    function stopTimer() {
        if (timerId) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    function startTimer() {
        if (!isPlaying) return;
        stopTimer();
        timerId = setInterval(next, config.delay);
    }

    function restartTimer() {
        if (isPlaying) startTimer();
    }

    function setPlaying(playing) {
        isPlaying = playing;
        toggleBtn.innerHTML = playing ? '&#10074;&#10074;' : '&#9654;';
        toggleBtn.setAttribute(
            'aria-label',
            playing ? 'Mettre en pause le diaporama' : 'Reprendre le diaporama'
        );
        if (playing) startTimer(); else stopTimer();
    }

    /* ---------- Écouteurs ---------- */
    prevBtn.addEventListener('click', () => { prev(); restartTimer(); });
    nextBtn.addEventListener('click', () => { next(); restartTimer(); });
    toggleBtn.addEventListener('click', () => setPlaying(!isPlaying));

    if (config.pauseOnHover) {
        carousel.addEventListener('mouseenter', stopTimer);
        carousel.addEventListener('mouseleave', () => { if (isPlaying) startTimer(); });
        carousel.addEventListener('focusin',   stopTimer);
        carousel.addEventListener('focusout',  (e) => {
            if (!carousel.contains(e.relatedTarget) && isPlaying) startTimer();
        });
    }

    /* ---------- Navigation clavier ---------- */
    carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft')  { prev(); restartTimer(); e.preventDefault(); }
        if (e.key === 'ArrowRight') { next(); restartTimer(); e.preventDefault(); }
    });

    /* ---------- Balayage tactile (Pointer Events) ---------- */
    let startX = null;
    let startY = null;

    carousel.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        startX = e.clientX;
        startY = e.clientY;
    });

    carousel.addEventListener('pointerup', (e) => {
        if (startX === null) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        startX = null;
        startY = null;

        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            dx < 0 ? next() : prev();
            restartTimer();
        }
    });

    carousel.addEventListener('pointercancel', () => {
        startX = null;
        startY = null;
    });

    /* ---------- Initialisation ---------- */
    showSlide(0);

    if (prefersReducedMotion && isPlaying) {
        setPlaying(false); // pas d'autoplay si l'utilisateur préfère un mouvement réduit
    } else {
        setPlaying(isPlaying); // démarre (ou non) selon la config
    }
})();