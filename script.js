/**
 * AURELIO'S STEAKHOUSE - Main JavaScript
 * Production-quality vanilla JS for all interactive features
 * @version 1.0.0
 */

(function() {
    'use strict';

    // ==================== DOM READY ====================
    document.addEventListener('DOMContentLoaded', function() {
        initNavigation();
        initScrollReveal();
        initCounters();
        initMenuTabs();
        initTestimonialsSlider();
        initReservationForm();
        initLightbox();
        initFaqAccordion();
        initNewsletterForm();
        initScrollToTop();
        initDateInput();
    });

    // ==================== NAVIGATION ====================
    function initNavigation() {
        const header = document.getElementById('header');
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        const navLinks = document.querySelectorAll('.nav-link');

        // Sticky header on scroll
        let lastScrollY = window.scrollY;
        let ticking = false;

        function updateHeader() {
            const scrollY = window.scrollY;

            if (scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            lastScrollY = scrollY;
            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }, { passive: true });

        // Mobile menu toggle
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', function() {
                const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
                navToggle.setAttribute('aria-expanded', !isExpanded);
                navMenu.classList.toggle('active');
                document.body.style.overflow = isExpanded ? '' : 'hidden';
            });

            // Close mobile menu on link click
            navLinks.forEach(function(link) {
                link.addEventListener('click', function() {
                    navToggle.setAttribute('aria-expanded', 'false');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                });
            });

            // Close mobile menu on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                    navToggle.setAttribute('aria-expanded', 'false');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                    navToggle.focus();
                }
            });
        }

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const headerHeight = header.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ==================== SCROLL REVEAL ANIMATIONS ====================
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

        if (revealElements.length === 0) return;

        const revealObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        });

        revealElements.forEach(function(el) {
            revealObserver.observe(el);
        });
    }

    // ==================== ANIMATED COUNTERS ====================
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number');

        if (counters.length === 0) return;

        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'), 10);
                    const suffix = counter.getAttribute('data-suffix') || '';
                    const duration = 2000; // 2 seconds
                    const startTime = performance.now();

                    function updateCounter(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);

                        // Easing function (ease-out-cubic)
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const current = Math.floor(eased * target);

                        counter.textContent = current + suffix;

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + suffix;
                        }
                    }

                    requestAnimationFrame(updateCounter);
                    counterObserver.unobserve(counter);
                }
            });
        }, {
            threshold: 0.5
        });

        counters.forEach(function(counter) {
            counterObserver.observe(counter);
        });
    }

    // ==================== MENU TABS ====================
    function initMenuTabs() {
        const tabs = document.querySelectorAll('.menu-tab');
        const panels = document.querySelectorAll('.menu-panel');

        if (tabs.length === 0) return;

        tabs.forEach(function(tab) {
            tab.addEventListener('click', function() {
                const targetId = this.getAttribute('aria-controls');

                // Deactivate all tabs
                tabs.forEach(function(t) {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                    t.setAttribute('tabindex', '-1');
                });

                // Hide all panels
                panels.forEach(function(p) {
                    p.classList.remove('active');
                    p.hidden = true;
                });

                // Activate clicked tab
                this.classList.add('active');
                this.setAttribute('aria-selected', 'true');
                this.setAttribute('tabindex', '0');

                // Show target panel
                const targetPanel = document.getElementById(targetId);
                if (targetPanel) {
                    targetPanel.classList.add('active');
                    targetPanel.hidden = false;
                }
            });

            // Keyboard navigation for tabs
            tab.addEventListener('keydown', function(e) {
                const tabList = Array.from(tabs);
                const currentIndex = tabList.indexOf(this);
                let newIndex = currentIndex;

                if (e.key === 'ArrowRight') {
                    newIndex = (currentIndex + 1) % tabList.length;
                } else if (e.key === 'ArrowLeft') {
                    newIndex = (currentIndex - 1 + tabList.length) % tabList.length;
                } else if (e.key === 'Home') {
                    newIndex = 0;
                } else if (e.key === 'End') {
                    newIndex = tabList.length - 1;
                }

                if (newIndex !== currentIndex) {
                    e.preventDefault();
                    tabList[newIndex].focus();
                    tabList[newIndex].click();
                }
            });
        });
    }

    // ==================== TESTIMONIALS SLIDER ====================
    function initTestimonialsSlider() {
        const track = document.getElementById('testimonialsTrack');
        const slides = document.querySelectorAll('.testimonial-slide');
        const prevBtn = document.getElementById('testimonialPrev');
        const nextBtn = document.getElementById('testimonialNext');
        const dots = document.querySelectorAll('.testimonial-dot');

        if (slides.length === 0) return;

        let currentSlide = 0;
        let autoPlayInterval;
        const autoPlayDelay = 6000; // 6 seconds

        function goToSlide(index) {
            // Wrap around
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;

            currentSlide = index;

            // Update slides
            slides.forEach(function(slide, i) {
                slide.classList.toggle('active', i === currentSlide);
            });

            // Update dots
            dots.forEach(function(dot, i) {
                dot.classList.toggle('active', i === currentSlide);
                dot.setAttribute('aria-selected', i === currentSlide ? 'true' : 'false');
                dot.setAttribute('tabindex', i === currentSlide ? '0' : '-1');
            });
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        function startAutoPlay() {
            stopAutoPlay();
            autoPlayInterval = setInterval(nextSlide, autoPlayDelay);
        }

        function stopAutoPlay() {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
                autoPlayInterval = null;
            }
        }

        // Event listeners
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                prevSlide();
                stopAutoPlay();
                startAutoPlay();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                nextSlide();
                stopAutoPlay();
                startAutoPlay();
            });
        }

        dots.forEach(function(dot, index) {
            dot.addEventListener('click', function() {
                goToSlide(index);
                stopAutoPlay();
                startAutoPlay();
            });
        });

        // Pause on hover
        const slider = document.getElementById('testimonialsSlider');
        if (slider) {
            slider.addEventListener('mouseenter', stopAutoPlay);
            slider.addEventListener('mouseleave', startAutoPlay);
        }

        // Touch/swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        if (slider) {
            slider.addEventListener('touchstart', function(e) {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            slider.addEventListener('touchend', function(e) {
                touchEndX = e.changedTouches[0].screenX;
                const diff = touchStartX - touchEndX;

                if (Math.abs(diff) > 50) {
                    if (diff > 0) {
                        nextSlide();
                    } else {
                        prevSlide();
                    }
                    stopAutoPlay();
                    startAutoPlay();
                }
            }, { passive: true });
        }

        // Start autoplay
        startAutoPlay();
    }

    // ==================== RESERVATION FORM ====================
    function initReservationForm() {
        const form = document.getElementById('reservationForm');
        if (!form) return;

        const fields = {
            name: { el: document.getElementById('resName'), error: document.getElementById('resNameError') },
            email: { el: document.getElementById('resEmail'), error: document.getElementById('resEmailError') },
            phone: { el: document.getElementById('resPhone'), error: document.getElementById('resPhoneError') },
            guests: { el: document.getElementById('resGuests'), error: document.getElementById('resGuestsError') },
            date: { el: document.getElementById('resDate'), error: document.getElementById('resDateError') },
            time: { el: document.getElementById('resTime'), error: document.getElementById('resTimeError') }
        };

        const submitBtn = document.getElementById('resSubmitBtn');
        const successMsg = document.getElementById('formSuccess');

        // Validation rules
        const validators = {
            name: function(value) {
                if (!value.trim()) return 'Please enter your full name';
                if (value.trim().length < 2) return 'Name must be at least 2 characters';
                return '';
            },
            email: function(value) {
                if (!value.trim()) return 'Please enter your email address';
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) return 'Please enter a valid email address';
                return '';
            },
            phone: function(value) {
                if (!value.trim()) return 'Please enter your phone number';
                const phoneRegex = /^[\d\s\-\(\)\+]{10,}$/;
                if (!phoneRegex.test(value.replace(/\s/g, ''))) return 'Please enter a valid phone number';
                return '';
            },
            guests: function(value) {
                if (!value) return 'Please select number of guests';
                return '';
            },
            date: function(value) {
                if (!value) return 'Please select a date';
                const selectedDate = new Date(value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (selectedDate < today) return 'Please select a future date';
                return '';
            },
            time: function(value) {
                if (!value) return 'Please select a time';
                return '';
            }
        };

        function validateField(fieldName) {
            const field = fields[fieldName];
            if (!field || !field.el) return true;

            const value = field.el.value;
            const error = validators[fieldName](value);

            if (error) {
                field.el.classList.add('error');
                field.error.textContent = error;
                return false;
            } else {
                field.el.classList.remove('error');
                field.error.textContent = '';
                return true;
            }
        }

        function validateForm() {
            let isValid = true;
            Object.keys(fields).forEach(function(fieldName) {
                if (!validateField(fieldName)) {
                    isValid = false;
                }
            });
            return isValid;
        }

        // Real-time validation on blur
        Object.keys(fields).forEach(function(fieldName) {
            const field = fields[fieldName];
            if (field && field.el) {
                field.el.addEventListener('blur', function() {
                    validateField(fieldName);
                });

                field.el.addEventListener('input', function() {
                    if (field.el.classList.contains('error')) {
                        validateField(fieldName);
                    }
                });
            }
        });

        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!validateForm()) {
                // Focus first invalid field
                const firstInvalid = form.querySelector('.error');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
                return;
            }

            // Show loading state
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(function() {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;

                // Hide form, show success
                form.querySelectorAll('.form-row, .form-group, .form-title').forEach(function(el) {
                    el.style.display = 'none';
                });
                successMsg.classList.add('visible');

                // Reset form after delay
                setTimeout(function() {
                    form.reset();
                    successMsg.classList.remove('visible');
                    form.querySelectorAll('.form-row, .form-group, .form-title').forEach(function(el) {
                        el.style.display = '';
                    });
                }, 5000);
            }, 1500);
        });
    }

    // ==================== LIGHTBOX ====================
    function initLightbox() {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxCaption = document.getElementById('lightboxCaption');
        const lightboxClose = document.getElementById('lightboxClose');
        const lightboxPrev = document.getElementById('lightboxPrev');
        const lightboxNext = document.getElementById('lightboxNext');
        const galleryItems = document.querySelectorAll('.gallery-item');

        if (!lightbox || galleryItems.length === 0) return;

        let currentIndex = 0;
        const galleryData = [];

        // Build gallery data
        galleryItems.forEach(function(item, index) {
            const img = item.querySelector('img');
            const caption = item.querySelector('.gallery-caption');

            if (img) {
                galleryData.push({
                    src: img.getAttribute('data-lightbox') || img.src,
                    alt: img.alt,
                    caption: caption ? caption.textContent : img.alt
                });

                item.addEventListener('click', function() {
                    openLightbox(index);
                });

                // Keyboard accessibility
                item.setAttribute('tabindex', '0');
                item.setAttribute('role', 'button');
                item.addEventListener('keydown', function(e) {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openLightbox(index);
                    }
                });
            }
        });

        function openLightbox(index) {
            currentIndex = index;
            updateLightboxContent();
            lightbox.hidden = false;
            document.body.style.overflow = 'hidden';
            lightboxClose.focus();
        }

        function closeLightbox() {
            lightbox.hidden = true;
            document.body.style.overflow = '';
        }

        function updateLightboxContent() {
            const data = galleryData[currentIndex];
            lightboxImg.src = data.src;
            lightboxImg.alt = data.alt;
            lightboxCaption.textContent = data.caption;
        }

        function nextImage() {
            currentIndex = (currentIndex + 1) % galleryData.length;
            updateLightboxContent();
        }

        function prevImage() {
            currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
            updateLightboxContent();
        }

        // Event listeners
        lightboxClose.addEventListener('click', closeLightbox);
        lightboxNext.addEventListener('click', nextImage);
        lightboxPrev.addEventListener('click', prevImage);

        // Close on background click
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (lightbox.hidden) return;

            if (e.key === 'Escape') {
                closeLightbox();
            } else if (e.key === 'ArrowRight') {
                nextImage();
            } else if (e.key === 'ArrowLeft') {
                prevImage();
            }
        });
    }

    // ==================== FAQ ACCORDION ====================
    function initFaqAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');

        if (faqItems.length === 0) return;

        faqItems.forEach(function(item) {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');

            if (!question || !answer) return;

            question.addEventListener('click', function() {
                const isExpanded = question.getAttribute('aria-expanded') === 'true';

                // Close all other items (optional - remove for multi-open)
                faqItems.forEach(function(otherItem) {
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    const otherAnswer = otherItem.querySelector('.faq-answer');

                    if (otherQuestion !== question) {
                        otherQuestion.setAttribute('aria-expanded', 'false');
                        otherAnswer.hidden = true;
                    }
                });

                // Toggle current item
                question.setAttribute('aria-expanded', !isExpanded);
                answer.hidden = isExpanded;
            });

            // Keyboard support
            question.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    question.click();
                }
            });
        });
    }

    // ==================== NEWSLETTER FORM ====================
    function initNewsletterForm() {
        const form = document.getElementById('newsletterForm');
        if (!form) return;

        const emailInput = document.getElementById('newsletterEmail');
        const errorEl = document.getElementById('newsletterError');
        const successEl = document.getElementById('newsletterSuccess');

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Reset states
            errorEl.textContent = '';
            emailInput.classList.remove('error');
            successEl.classList.remove('visible');

            // Validate
            if (!email) {
                errorEl.textContent = 'Please enter your email address';
                emailInput.classList.add('error');
                emailInput.focus();
                return;
            }

            if (!emailRegex.test(email)) {
                errorEl.textContent = 'Please enter a valid email address';
                emailInput.classList.add('error');
                emailInput.focus();
                return;
            }

            // Simulate subscription
            emailInput.disabled = true;

            setTimeout(function() {
                emailInput.disabled = false;
                emailInput.value = '';
                successEl.classList.add('visible');

                setTimeout(function() {
                    successEl.classList.remove('visible');
                }, 4000);
            }, 1000);
        });

        // Clear error on input
        emailInput.addEventListener('input', function() {
            if (emailInput.classList.contains('error')) {
                errorEl.textContent = '';
                emailInput.classList.remove('error');
            }
        });
    }

    // ==================== SCROLL TO TOP ====================
    function initScrollToTop() {
        const scrollTopBtn = document.getElementById('scrollTop');
        if (!scrollTopBtn) return;

        let ticking = false;

        function toggleScrollTop() {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
                scrollTopBtn.hidden = false;
            } else {
                scrollTopBtn.classList.remove('visible');
            }
            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                window.requestAnimationFrame(toggleScrollTop);
                ticking = true;
            }
        }, { passive: true });

        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==================== DATE INPUT MIN VALUE ====================
    function initDateInput() {
        const dateInput = document.getElementById('resDate');
        if (!dateInput) return;

        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');

        dateInput.setAttribute('min', yyyy + '-' + mm + '-' + dd);
    }

})();
