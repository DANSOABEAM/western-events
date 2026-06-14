const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}

const heroSlides = document.querySelectorAll('.hero-slide');
if (heroSlides.length) {
    heroSlides[0].classList.add('active');
    setInterval(() => {
        const active = document.querySelector('.hero-slide.active') || heroSlides[0];
        const next = heroSlides[(Array.from(heroSlides).indexOf(active) + 1) % heroSlides.length];
        active.classList.remove('active');
        next.classList.add('active');
    }, 5200);
}

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: .14 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = new Date().toISOString().split('T')[0];
});

document.querySelectorAll('[data-static-form]').forEach(form => {
    form.addEventListener('submit', event => {
        event.preventDefault();
        const alertBox = form.querySelector('.alert');
        if (!alertBox) return;
        alertBox.textContent = form.dataset.successMessage || 'Thank you. Your request has been received.';
        alertBox.className = 'alert show success';
        form.reset();
    });
});

document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        const filter = button.dataset.filter;
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.hidden = filter !== 'all' && item.dataset.category !== filter;
            if (item.hidden) {
                item.querySelectorAll('video').forEach(video => video.pause());
            } else {
                item.querySelectorAll('video').forEach(video => {
                    video.muted = true;
                    video.volume = 0;
                    video.play().catch(() => {});
                });
            }
        });
    });
});

document.querySelectorAll('.gallery-item video').forEach(video => {
    video.muted = true;
    video.volume = 0;
    video.setAttribute('muted', '');
    video.setAttribute('autoplay', '');
    video.setAttribute('preload', 'auto');
    video.addEventListener('playing', () => {
        video.closest('.gallery-item')?.classList.add('video-ready');
    });
    video.addEventListener('pause', () => {
        if (video.currentTime === 0) {
            video.closest('.gallery-item')?.classList.remove('video-ready');
        }
    });
    video.addEventListener('loadedmetadata', () => {
        if (video.currentTime === 0) {
            video.currentTime = Math.min(.15, video.duration || .15);
        }
    }, { once: true });
    video.play().catch(() => {});
});

const lightbox = document.querySelector('.lightbox');
if (lightbox) {
    const image = lightbox.querySelector('img');
    const video = lightbox.querySelector('video');
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', () => {
            video.pause();
            video.removeAttribute('src');
            video.style.display = 'none';
            image.src = img.src;
            image.alt = img.alt;
            image.style.display = 'block';
            lightbox.classList.add('open');
        });
    });
    document.querySelectorAll('.gallery-item video').forEach(sourceVideo => {
        sourceVideo.addEventListener('click', () => {
            image.removeAttribute('src');
            image.style.display = 'none';
            video.src = sourceVideo.currentSrc || sourceVideo.querySelector('source')?.src || '';
            video.muted = true;
            video.volume = 0;
            video.style.display = 'block';
            lightbox.classList.add('open');
            video.play().catch(() => {});
        });
    });
    lightbox.addEventListener('click', event => {
        if (event.target === lightbox || event.target.closest('button')) {
            lightbox.classList.remove('open');
            video.pause();
        }
    });
}
