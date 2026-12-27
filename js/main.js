document.addEventListener('DOMContentLoaded', () => {
    const WHATSAPP_NUMBER = '584227777050';

    // Meta Pixel Events: AddToCart (CTAs al formulario / WhatsApp flotante) e InitiateCheckout (envío de formulario)
    window.trackAddToCart = function trackAddToCart(sourceLabel) {
        if (typeof window.fbq === 'function') {
            window.fbq('track', 'AddToCart', {
                content_name: 'Clima Solution Técnicos - Zulia',
                content_category: 'Insumos y Gases Refrigerantes',
                content_ids: ['tecnicos-insumos-zulia'],
                content_type: 'product',
                value: 18,
                currency: 'USD',
                cta_source: sourceLabel || 'cta_formulario'
            });
        }
    };

    window.trackLeadConversion = function trackLeadConversion(leadData) {
        if (typeof window.fbq === 'function') {
            window.fbq('track', 'InitiateCheckout', {
                content_name: 'Clima Solution Técnicos - Zulia',
                content_category: 'Insumos y Gases Refrigerantes',
                content_ids: ['tecnicos-insumos-zulia'],
                content_type: 'product',
                num_items: 1,
                value: 18,
                currency: 'USD'
            });
        }
        if (typeof window.gtag === 'function') {
            window.gtag('event', 'begin_checkout', {
                event_category: 'tecnicos_landing',
                event_label: leadData.location
            });
        }
    };

    // 1. Header Scrolled State + Active Nav Link
    const header = document.getElementById('main-header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const onScroll = () => {
        if (window.scrollY > 45) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        const scrollPos = window.scrollY + 140;
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 2. Menú Móvil
    const mobileBtn = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    const closeMobileMenu = () => {
        if (!mobileBtn || !navMenu) return;
        mobileBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        navLinks.forEach(link => link.addEventListener('click', closeMobileMenu));
    }

    // 3. Efecto Typing Rotativo en el Hero
    const typingContainer = document.getElementById('typing-text');
    if (typingContainer) {
        const phrases = [
            'Gas refrigerante por kilo desde $18 (R410A, R22, R134a).',
            'Herramientas Wipcool, Total, tubería de cobre e insumos.',
            'Stock permanente en Tierra Negra para no parar tu servicio.'
        ];
        let phraseIdx = 0;
        let charIdx = 0;
        let deleting = false;

        const tick = () => {
            const current = phrases[phraseIdx];
            if (!deleting) {
                charIdx++;
                typingContainer.textContent = current.slice(0, charIdx);
                if (charIdx === current.length) {
                    deleting = true;
                    setTimeout(tick, 2200);
                    return;
                }
                setTimeout(tick, 46);
            } else {
                charIdx--;
                typingContainer.textContent = current.slice(0, charIdx);
                if (charIdx === 0) {
                    deleting = false;
                    phraseIdx = (phraseIdx + 1) % phrases.length;
                    setTimeout(tick, 350);
                    return;
                }
                setTimeout(tick, 22);
            }
        };
        setTimeout(tick, 500);
    }

    // 4. Animaciones Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });
    revealElements.forEach(el => revealObserver.observe(el));

    // 5. Contadores Animados en Glass Stats
    const statNumbers = document.querySelectorAll('.stat-num');
    const statsContainer = document.querySelector('.glass-stats');
    let counted = false;

    if (statsContainer && statNumbers.length) {
        const countObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !counted) {
                counted = true;
                statNumbers.forEach(stat => {
                    const target = parseFloat(stat.getAttribute('data-count'));
                    const duration = 1500;
                    const startTime = performance.now();

                    const updateCounter = (now) => {
                        const progress = Math.min((now - startTime) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        stat.textContent = Math.round(target * eased);
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            stat.textContent = String(target);
                        }
                    };
                    requestAnimationFrame(updateCounter);
                });
            }
        }, { threshold: 0.4 });
        countObserver.observe(statsContainer);
    }

    // 6. Marquee Infinito
    const marqueeTrack = document.querySelector('.marquee-track');
    if (marqueeTrack) {
        const clone = marqueeTrack.cloneNode(true);
        marqueeTrack.parentElement.appendChild(clone);
    }

    // 7. Navegación Carrusel Reseñas Google
    const grSlider = document.getElementById('gr-slider');
    const grPrev = document.getElementById('gr-prev');
    const grNext = document.getElementById('gr-next');

    if (grSlider && grPrev && grNext) {
        grPrev.addEventListener('click', () => {
            grSlider.scrollBy({ left: -310, behavior: 'smooth' });
        });
        grNext.addEventListener('click', () => {
            grSlider.scrollBy({ left: 310, behavior: 'smooth' });
        });
    }

    // 8. Acordeón FAQ
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const btn = item.querySelector('.accordion-header');
        btn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            accordionItems.forEach(acc => acc.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // 9. Todos los CTAs y el botón flotante dirigen al formulario #cotizar
    const formCard = document.getElementById('lead-form-card');
    const leadForm = document.getElementById('tecnicos-lead-form');
    const nameInput = document.getElementById('lead-name');
    const phoneInput = document.getElementById('lead-whatsapp');
    const locationInput = document.getElementById('lead-location');
    const formSuccessBox = document.getElementById('form-success-box');
    const waFallbackLink = document.getElementById('wa-fallback-link');
    const resetFormBtn = document.getElementById('reset-form-btn');
    const formButtons = document.querySelectorAll('.js-to-form, a[href="#cotizar"]');

    formButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            closeMobileMenu();

            const sourceLabel = btn.classList.contains('whatsapp-float')
                ? 'boton_flotante_whatsapp'
                : (btn.textContent.trim().replace(/\s+/g, ' ') || 'cta_formulario');
            window.trackAddToCart(sourceLabel);

            if (formSuccessBox && !formSuccessBox.hidden && leadForm) {
                formSuccessBox.hidden = true;
                leadForm.hidden = false;
            }

            const targetSection = document.getElementById('cotizar');
            if (targetSection) {
                const y = targetSection.getBoundingClientRect().top + window.scrollY - 84;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }

            if (formCard) {
                formCard.classList.remove('form-highlight');
                void formCard.offsetWidth;
                formCard.classList.add('form-highlight');
                setTimeout(() => formCard.classList.remove('form-highlight'), 1800);
            }

            setTimeout(() => {
                if (nameInput && leadForm && !leadForm.hidden) {
                    nameInput.focus({ preventScroll: true });
                }
            }, 650);
        });
    });

    // 10. Validación del Formulario y Envío a WhatsApp (+58 Venezuela)
    const errorName = document.getElementById('error-name');
    const errorWhatsapp = document.getElementById('error-whatsapp');
    const errorLocation = document.getElementById('error-location');

    const normalizeVePhone = (raw) => {
        let digits = raw.replace(/\D/g, '');
        if (digits.startsWith('58') && digits.length > 10) {
            digits = digits.slice(2);
        }
        if (digits.startsWith('0')) {
            digits = digits.slice(1);
        }
        return digits.slice(0, 10);
    };

    if (phoneInput) {
        phoneInput.addEventListener('input', () => {
            const clean = normalizeVePhone(phoneInput.value);
            phoneInput.value = clean.length > 3 ? `${clean.slice(0, 3)} ${clean.slice(3)}` : clean;
            phoneInput.classList.remove('is-invalid');
            if (errorWhatsapp) errorWhatsapp.textContent = '';
        });
    }

    if (nameInput) {
        nameInput.addEventListener('input', () => {
            nameInput.classList.remove('is-invalid');
            if (errorName) errorName.textContent = '';
        });
    }

    if (locationInput) {
        locationInput.addEventListener('input', () => {
            locationInput.classList.remove('is-invalid');
            if (errorLocation) errorLocation.textContent = '';
        });
    }

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = nameInput.value.trim();
            const cleanPhone = normalizeVePhone(phoneInput.value);
            const location = locationInput.value.trim();

            let isValid = true;

            if (name.length < 2) {
                nameInput.classList.add('is-invalid');
                errorName.textContent = 'Por favor escribe tu nombre.';
                isValid = false;
            }

            if (!/^(412|414|416|422|424|426)\d{7}$/.test(cleanPhone)) {
                phoneInput.classList.add('is-invalid');
                errorWhatsapp.textContent = 'Ingresa un WhatsApp válido de Venezuela (10 dígitos, ej. 414 1234567).';
                isValid = false;
            }

            if (location.length < 2) {
                locationInput.classList.add('is-invalid');
                errorLocation.textContent = 'Por favor indica tu localidad o sector en el Zulia.';
                isValid = false;
            }

            if (!isValid) return;

            const formattedPhone = `+58 ${cleanPhone.slice(0, 3)}-${cleanPhone.slice(3)}`;

            window.trackLeadConversion({
                name,
                whatsapp: formattedPhone,
                location
            });

            const message = [
                '¡Hola Clima Solution! Soy técnico en refrigeración y quiero consultar stock y precios.',
                `• Nombre: ${name}`,
                `• WhatsApp: ${formattedPhone}`,
                `• Localidad: ${location}`
            ].join('\n');

            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

            if (waFallbackLink) {
                waFallbackLink.href = whatsappUrl;
            }

            leadForm.hidden = true;
            if (formSuccessBox) formSuccessBox.hidden = false;

            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }

    if (resetFormBtn && leadForm && formSuccessBox) {
        resetFormBtn.addEventListener('click', () => {
            formSuccessBox.hidden = true;
            leadForm.hidden = false;
            nameInput.focus();
        });
    }
});
