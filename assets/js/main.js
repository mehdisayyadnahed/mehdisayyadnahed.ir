// هماهنگ‌سازی زبان و تم از حافظه مرورگر یا ترجیحات سیستم
(function() {
    // ۱. هماهنگ‌سازی زبان
    const savedLang = localStorage.getItem('preferred-language') || 'fa';
    document.documentElement.setAttribute('lang', savedLang);
    document.documentElement.setAttribute('dir', savedLang === 'fa' ? 'rtl' : 'ltr');
    if (savedLang === 'fa') {
        document.title = "مهدی صیاد | کاوش در مسیر رشد";
    } else {
        document.title = "Mehdi Sayyad | Exploring the Path of Growth";
    }

    // ۲. هماهنگ‌سازی تم سیستمی یا ذخیره‌شده
    const savedTheme = localStorage.getItem('modern-portfolio-theme');
    if (savedTheme) {
        if (document.body) document.body.setAttribute('data-theme', savedTheme);
    } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (document.body) document.body.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
    }
})();

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
        Dynamic Language Toggle & Routing
        ========================================== */
    const languageToggle = document.getElementById('language-toggle');

    function setDynamicLanguage(lang) {
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', lang === 'fa' ? 'rtl' : 'ltr');

        localStorage.setItem('preferred-language', lang);

        if (lang === 'fa') {
            document.title = "مهدی صیاد | کاوش در مسیر رشد";
        } else {
            document.title = "Mehdi Sayyad | Exploring the Path of Growth";
        }

        const langIcon = document.getElementById('language-icon');
        if (langIcon) {
            if (lang === 'en') {
                langIcon.classList.add('fa-flip-horizontal');
            } else {
                langIcon.classList.remove('fa-flip-horizontal');
            }
        }

        const mobileMenu = document.getElementById('mobile-menu');
        const closeBtn = document.getElementById('close-menu');
        const mobileOverlay = document.getElementById('mobile-overlay');

        if (mobileMenu) {
            const isActive = mobileMenu.classList.contains('active');
            mobileMenu.className = (lang === 'fa' ? 'mobile-menu' : 'mobile-menu-en') + (isActive ? ' active' : '');
        }
        if (closeBtn) {
            closeBtn.className = lang === 'fa' ? 'close-menu-btn' : 'close-menu-en-btn';
        }
        if (mobileOverlay) {
            const isActive = mobileOverlay.classList.contains('active');
            mobileOverlay.className = (lang === 'fa' ? 'mobile-menu-overlay' : 'mobile-menu-en-overlay') + (isActive ? ' active' : '');
        }
    }

    const savedLanguage = localStorage.getItem('preferred-language') || 'fa';
    setDynamicLanguage(savedLanguage);

    if (languageToggle) {
        languageToggle.addEventListener('click', (e) => {
            e.preventDefault();
            const currentLang = document.documentElement.getAttribute('lang') || 'fa';
            const newLang = currentLang === 'fa' ? 'en' : 'fa';
            setDynamicLanguage(newLang);
        });
    }

    /* ==========================================
        Scroll Progress Bar
        ========================================== */
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        if (!scrollProgress) return;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.width = `${scrollPercent}%`;
    });

    /* ==========================================
        Mobile Drawer Menu Logic
        ========================================== */
    const mobileMenuBtn = document.getElementById('open-menu');
    const closeMenuBtn = document.getElementById('close-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item, .mobile-nav-en-item');

    function openMobileMenu() {
        if (mobileMenu) mobileMenu.classList.add('active');
        if (mobileOverlay) mobileOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        if (mobileMenu) mobileMenu.classList.remove('active');
        if (mobileOverlay) mobileOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
        document.body.style.overflowX = 'hidden';
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMobileMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);

    mobileNavItems.forEach(item => {
        item.addEventListener('click', closeMobileMenu);
    });

    /* ==========================================
        Custom Cursor Logic (Desktop Only)
        ========================================== */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    const isTouchDevice = !window.matchMedia("(pointer: fine)").matches;

    if (!isTouchDevice && cursorDot && cursorOutline) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        const hoverTargets = document.querySelectorAll('a, button, .bento-box, .modern-project-card, .service-card, .testimonial-card');
        hoverTargets.forEach(target => {
            target.addEventListener('mouseenter', () => {
                cursorOutline.style.width = '60px';
                cursorOutline.style.height = '60px';
                cursorOutline.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
            });
            target.addEventListener('mouseleave', () => {
                cursorOutline.style.width = '40px';
                cursorOutline.style.height = '40px';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });
    } else {
        if (cursorDot) cursorDot.style.display = 'none';
        if (cursorOutline) cursorOutline.style.display = 'none';
    }

    /* ==========================================
        Typing Effect (Persian)
        ========================================== */
    const typedTextSpan = document.getElementById("typed-text");
    const textArray = ["مهندس نرم‌افزار", "برنامه‌نویس", "کاوشگر مسیر رشد", "همراه در رشد دیجیتال"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (!typedTextSpan) return;
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (!typedTextSpan) return;
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 1100);
        }
    }

    if (textArray.length && typedTextSpan) setTimeout(type, newTextDelay + 250);

    /* ==========================================
        Typing Effect (English)
        ========================================== */
    const typedTextSpanEn = document.getElementById("typed-text-en");
    const textArrayEn = ["Software Engineer", "Programmer", "Growth Explorer", "Digital Growth Builder"];
    const typingDelayEn = 100;
    const erasingDelayEn = 50;
    const newTextDelayEn = 2000;
    let textArrayIndexEn = 0;
    let charIndexEn = 0;

    function type_en() {
        if (!typedTextSpanEn) return;
        if (charIndexEn < textArrayEn[textArrayIndexEn].length) {
            typedTextSpanEn.textContent += textArrayEn[textArrayIndexEn].charAt(charIndexEn);
            charIndexEn++;
            setTimeout(type_en, typingDelayEn);
        } else {
            setTimeout(erase_en, newTextDelayEn);
        }
    }

    function erase_en() {
        if (!typedTextSpanEn) return;
        if (charIndexEn > 0) {
            typedTextSpanEn.textContent = textArrayEn[textArrayIndexEn].substring(0, charIndexEn - 1);
            charIndexEn--;
            setTimeout(erase_en, erasingDelayEn);
        } else {
            textArrayIndexEn++;
            if (textArrayIndexEn >= textArrayEn.length) textArrayIndexEn = 0;
            setTimeout(type_en, typingDelayEn + 1100);
        }
    }

    if (textArrayEn.length && typedTextSpanEn) setTimeout(type_en, newTextDelayEn + 250);

    /* ==========================================
        Dark/Light Theme Toggle (System preference compatible)
        ========================================== */
    const body = document.body;
    const savedTheme = localStorage.getItem('modern-portfolio-theme');
    let activeTheme = 'dark';

    if (savedTheme) {
        activeTheme = savedTheme;
    } else {
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        activeTheme = prefersDark ? 'dark' : 'light';
    }

    body.setAttribute('data-theme', activeTheme);

    const themeToggleBtn = document.getElementById('theme-toggle');

    if (themeToggleBtn) {
        const themeIcon = themeToggleBtn.querySelector('i');

        function updateThemeIcon(theme) {
            if (themeIcon) {
                themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            }
        }

        updateThemeIcon(activeTheme);

        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            body.setAttribute('data-theme', newTheme);
            localStorage.setItem('modern-portfolio-theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    /* ==========================================
        Scroll Reveal Animation
        ========================================== */
    const progressBars = document.querySelectorAll('.progress-bar');

    function reveal() {
        const reveals = document.querySelectorAll(".reveal");
        const windowHeight = window.innerHeight;

        for (let i = 0; i < reveals.length; i++) {
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add("active");
            }
        }

        progressBars.forEach(bar => {
            const barPosition = bar.getBoundingClientRect().top;
            if (barPosition < windowHeight - 50) {
                const targetWidth = bar.getAttribute('data-width');
                bar.style.width = targetWidth;
            }
        });
    }
    window.addEventListener("scroll", reveal);
    reveal();

    /* ==========================================
        Smooth Scroll for Nav Links (With Modal Bypass)
        ========================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                if (targetElement.classList.contains('custom-modal-overlay') || this.classList.contains('custom-modal-close')) {
                    e.preventDefault();
                    history.pushState(null, null, targetId);
                    handleHashModalChange();
                    return;
                }

                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 90,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================
        Hash-Based Modal Routing (No Background Jumps)
        ========================================== */
    function handleHashModalChange() {
        const hash = window.location.hash;

        const activeModals = document.querySelectorAll('.custom-modal-overlay.active');
        activeModals.forEach(modal => {
            modal.classList.remove('active');
        });

        if (hash && hash !== '#') {
            const targetModal = document.querySelector(`.custom-modal-overlay${hash}`);
            if (targetModal) {
                targetModal.classList.add('active');
            }
        }
    }

    function closeActiveModal(activeModal) {
        const closeLink = activeModal.querySelector('.custom-modal-close');
        const returnHash = closeLink ? closeLink.getAttribute('href') : (window.location.pathname + window.location.search);
        history.pushState(null, null, returnHash);
        handleHashModalChange();
    }

    window.addEventListener('hashchange', handleHashModalChange);
    window.addEventListener('load', handleHashModalChange);

    window.addEventListener('click', (e) => {
        const activeModal = document.querySelector('.custom-modal-overlay.active');
        if (activeModal && e.target === activeModal) {
            e.preventDefault();
            closeActiveModal(activeModal);
        }
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.keyCode === 27) {
            const activeModal = document.querySelector('.custom-modal-overlay.active');
            if (activeModal) {
                e.preventDefault();
                closeActiveModal(activeModal);
            }
        }
    });

});
