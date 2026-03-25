

        /* Entrada  */
        window.addEventListener("load", () => {

            const circle = document.getElementById("circle-transition");
            const pageLoader = document.getElementById("page-loader");

            setTimeout(() => {

                // círculo empieza a crecer
                circle.classList.add("expand");

                setTimeout(() => {

                    // 🔥 DESVANECER loader
                    pageLoader.classList.add("fade-out");

                    setTimeout(() => {
                        pageLoader.style.display = "none";

                        document.getElementById("menuToggle").classList.add("show");

                        circle.classList.remove("expand");
                        circle.classList.add("shrink");

                        setTimeout(() => {
                            circle.style.display = "none";
                        }, 1000);

                    }, 100);

                }, 500);

            }, 800);

        });

        /////////////////////////////////////////////////////////////////////////

        document.addEventListener("DOMContentLoaded", () => {

            const features = document.querySelector(".features");
            const trigger = document.querySelector(".section-text");

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        features.classList.add("visible");
                        observer.disconnect();
                    }
                },
                {
                    threshold: 0.1
                }
            );

            observer.observe(trigger);
        });

        /////////////////////////////////////////////////////////////////////////

        const langSwitcher = document.querySelector(".lang-switcher");

        /* let lastScroll = 0; */
        window.addEventListener("scroll", () => {

            if (window.innerWidth >= 1024) {

                if (window.scrollY > 150) {
                    mobileBar.classList.add("visible");
                    if (langSwitcher) {
                        langSwitcher.classList.add("with-mobile-bar");
                    }
                } else {
                    mobileBar.classList.remove("visible");
                    if (langSwitcher) {
                        langSwitcher.classList.remove("with-mobile-bar");
                    }
                }

            } else if (langSwitcher) {
                langSwitcher.classList.remove("with-mobile-bar");
            }

        });


        function openCallBox() {
            var modal = document.getElementById("callGlass");
            if (modal) {
                modal.style.display = "flex";
            }
        }

        function closeCallBox() {
            var modal = document.getElementById("callGlass");
            if (modal) {
                modal.style.display = "none";
            }
        }

        function openReserveBox() {
            var modal = document.getElementById("reserveGlass");
            if (modal) {
                modal.style.display = "flex";
            }
        }

        function closeReserveBox() {
            var modal = document.getElementById("reserveGlass");
            if (modal) {
                modal.style.display = "none";
            }
        }

        function openReviewBox() {
            document.getElementById("reviewGlass").style.display = "flex";
            lockReviewModalScroll();
        }

        function closeReviewBox() {
            document.getElementById("reviewGlass").style.display = "none";
            unlockReviewModalScroll();
        }

        var reviewModalScrollTop = 0;
        var reviewModalLocked = false;

        function lockReviewModalScroll() {
            if (reviewModalLocked) {
                return;
            }

            reviewModalScrollTop = window.scrollY || document.documentElement.scrollTop || 0;
            document.documentElement.classList.add("review-modal-open");
            document.body.classList.add("review-modal-open");

            if (window.innerWidth >= 768) {
                document.body.classList.add("review-modal-fixed");
                document.body.style.top = "-" + reviewModalScrollTop + "px";
            }

            reviewModalLocked = true;
        }

        function unlockReviewModalScroll() {
            if (!reviewModalLocked) {
                return;
            }

            document.documentElement.classList.remove("review-modal-open");
            document.body.classList.remove("review-modal-open");
            document.body.classList.remove("review-modal-fixed");
            document.body.style.top = "";
            window.scrollTo(0, reviewModalScrollTop);
            reviewModalLocked = false;
        }

        function bindModalActions() {
            document.querySelectorAll("[data-modal-action]").forEach(function (element) {
                element.addEventListener("click", function (event) {
                    var action = element.getAttribute("data-modal-action");

                    if (!action) {
                        return;
                    }

                    if (element.tagName === "A" || element.tagName === "BUTTON") {
                        event.preventDefault();
                    }

                    if (action === "open-call") openCallBox();
                    if (action === "close-call") closeCallBox();
                    if (action === "open-reserve") openReserveBox();
                    if (action === "close-reserve") closeReserveBox();
                    if (action === "open-review") openReviewBox();
                    if (action === "close-review") closeReviewBox();
                    if (action === "close-success") closeSuccessBox();
                });
            });

            var reviewGlass = document.getElementById("reviewGlass");
            if (reviewGlass) {
                reviewGlass.addEventListener("click", function (event) {
                    if (event.target === reviewGlass) {
                        closeReviewBox();
                    }
                });
            }

            var successGlass = document.getElementById("successGlass");
            if (successGlass) {
                successGlass.addEventListener("click", function (event) {
                    if (event.target === successGlass) {
                        closeSuccessBox();
                    }
                });
            }
        }

        bindModalActions();

        /////////////////////////////////////////////////////////////////////////


        const slides = document.querySelectorAll(".slide");
        const dots = document.querySelectorAll(".dot");
        const prevBtn = document.querySelector(".prev");
        const nextBtn = document.querySelector(".next");

        let currentSlide = 0;
        let slideInterval = setInterval(nextSlide, 6000); // MÁS LENTO (6s)

        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove("active"));
            dots.forEach(dot => dot.classList.remove("active"));

            slides[index].classList.add("active");
            dots[index].classList.add("active");
        }

        function nextSlide() {
            currentSlide++;
            if (currentSlide >= slides.length) {
                currentSlide = 0;
            }
            showSlide(currentSlide);
        }

        function prevSlide() {
            currentSlide--;
            if (currentSlide < 0) {
                currentSlide = slides.length - 1;
            }
            showSlide(currentSlide);
        }

        nextBtn.addEventListener("click", () => {
            nextSlide();
            resetInterval();
        });

        prevBtn.addEventListener("click", () => {
            prevSlide();
            resetInterval();
        });

        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                currentSlide = index;
                showSlide(currentSlide);
                resetInterval();
            });
        });

        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 6000);
        }

        const galleryOpenBtn = document.getElementById("galleryOpenBtn");
        const galleryModal = document.getElementById("galleryModal");
        const galleryModalImage = document.getElementById("galleryModalImage");
        const galleryCloseBtn = document.getElementById("galleryCloseBtn");
        const galleryPrevBtn = document.getElementById("galleryPrevBtn");
        const galleryNextBtn = document.getElementById("galleryNextBtn");
        const galleryCounter = document.getElementById("galleryCounter");
        const galleryThumbs = document.getElementById("galleryThumbs");

        const baseGalleryImages = [
            {
                src: "./assets/menu-images/galeria1.jpg",
                alt: "Galería 1"
            },
            {
                src: "./assets/menu-images/galeria3.jfif",
                alt: "Galería 2"
            },
            {
                src: "./assets/menu-images/galeria4.jpg",
                alt: "Galería 3"
            },
            {
                src: "./assets/menu-images/galeria5.jfif",
                alt: "Galería 4"
            },
            {
                src: "./assets/menu-images/galeria6.jpg",
                alt: "Galería 5"
            }
        ];

        // Repeat each image 3 times interleaved: A B C D E A B C D E A B C D E
        const galleryRepeatCount = 3;
        const galleryImages = [];
        for (let repeat = 0; repeat < galleryRepeatCount; repeat += 1) {
            baseGalleryImages.forEach((image, baseIndex) => {
                galleryImages.push({
                    src: image.src,
                    alt: image.alt,
                    realIndex: baseIndex,
                    repeat
                });
            });
        }

        let currentGalleryIndex = 0;
        let thumbBaseCount = 0;
        let thumbVisibleCount = 5;
        let thumbSlideSize = 94;
        let thumbOffset = 0;
        let thumbAnimationFrame = null;
        let thumbLastFrameTime = 0;
        const thumbSpeedPxPerSecond = 38;

        function getThumbVisibleCount() {
            if (window.innerWidth < 540) return 3;
            if (window.innerWidth < 900) return 4;
            return 5;
        }

        function getThumbSlideSize() {
            const firstThumb = galleryThumbs ? galleryThumbs.querySelector(".gallery-thumb") : null;
            if (!firstThumb) {
                return 94;
            }

            const thumbRect = firstThumb.getBoundingClientRect();
            const trackStyles = window.getComputedStyle(galleryThumbs);
            const gap = parseFloat(trackStyles.columnGap || trackStyles.gap || "8") || 8;
            return thumbRect.width + gap;
        }

        function updateGalleryThumbs() {
            if (!galleryThumbs) {
                return;
            }

            galleryThumbs.querySelectorAll(".gallery-thumb").forEach((thumb, index) => {
                const realIndex = Number(thumb.dataset.index);
                thumb.classList.toggle("active", realIndex === currentGalleryIndex);
            });
        }

        function setThumbTrackPosition() {
            if (!galleryThumbs) {
                return;
            }

            galleryThumbs.style.transition = "none";
            galleryThumbs.style.transform = `translateX(-${thumbOffset}px)`;
        }

        function normalizeThumbOffset() {
            if (!galleryThumbs || thumbBaseCount === 0) {
                return;
            }

            const loopStart = thumbVisibleCount * thumbSlideSize;
            const loopLength = thumbBaseCount * thumbSlideSize;
            const loopEnd = loopStart + loopLength;

            if (thumbOffset < loopStart) {
                thumbOffset += loopLength;
            }

            if (thumbOffset >= loopEnd) {
                thumbOffset -= loopLength;
            }
        }

        function stepThumbs(timestamp) {
            if (!galleryThumbs || thumbBaseCount === 0) {
                thumbAnimationFrame = null;
                return;
            }

            if (!thumbLastFrameTime) {
                thumbLastFrameTime = timestamp;
            }

            const delta = Math.max(0, timestamp - thumbLastFrameTime);
            thumbLastFrameTime = timestamp;

            thumbOffset += (delta / 1000) * thumbSpeedPxPerSecond;
            normalizeThumbOffset();
            setThumbTrackPosition();

            thumbAnimationFrame = window.requestAnimationFrame(stepThumbs);
        }

        function startThumbAutoPlay() {
            if (!galleryThumbs || thumbBaseCount <= 1) {
                return;
            }

            stopThumbAutoPlay();
            thumbLastFrameTime = 0;
            thumbAnimationFrame = window.requestAnimationFrame(stepThumbs);
        }

        function stopThumbAutoPlay() {
            if (thumbAnimationFrame) {
                window.cancelAnimationFrame(thumbAnimationFrame);
                thumbAnimationFrame = null;
            }

            thumbLastFrameTime = 0;
        }

        function alignThumbCarouselToActive() {
            if (!galleryThumbs || thumbBaseCount === 0) {
                return;
            }

            thumbOffset = (thumbVisibleCount + currentGalleryIndex) * thumbSlideSize;
            normalizeThumbOffset();
            setThumbTrackPosition();
        }

        function buildGalleryThumbs() {
            if (!galleryThumbs || galleryImages.length === 0) {
                return;
            }

            galleryThumbs.innerHTML = "";

            thumbVisibleCount = getThumbVisibleCount();
            thumbBaseCount = galleryImages.length;

            const indexedGalleryImages = galleryImages.map((image, galleryIndex) => ({
                ...image,
                galleryIndex
            }));

            const leadingClones = indexedGalleryImages.slice(-thumbVisibleCount);
            const trailingClones = indexedGalleryImages.slice(0, thumbVisibleCount);
            const trackImages = [...leadingClones, ...indexedGalleryImages, ...trailingClones];

            trackImages.forEach((image) => {
                const thumbButton = document.createElement("button");
                thumbButton.type = "button";
                thumbButton.className = "gallery-thumb";
                thumbButton.setAttribute("aria-label", `Abrir ${image.alt}`);
                thumbButton.dataset.index = String(image.galleryIndex ?? 0);

                const thumbImage = document.createElement("img");
                thumbImage.src = image.src;
                thumbImage.alt = image.alt;
                thumbImage.loading = "lazy";

                thumbButton.appendChild(thumbImage);
                thumbButton.addEventListener("click", () => {
                    currentGalleryIndex = Number(thumbButton.dataset.index);
                    updateGalleryImage();
                    alignThumbCarouselToActive();
                });

                galleryThumbs.appendChild(thumbButton);
            });

            thumbSlideSize = getThumbSlideSize();
            thumbOffset = (thumbVisibleCount + currentGalleryIndex) * thumbSlideSize;
            normalizeThumbOffset();
            setThumbTrackPosition();
        }

        function updateGalleryImage() {
            if (!galleryModalImage || !galleryCounter || galleryImages.length === 0) {
                return;
            }

            const currentImage = galleryImages[currentGalleryIndex];
            galleryModalImage.src = currentImage.src;
            galleryModalImage.alt = currentImage.alt;
            galleryCounter.textContent = `${currentGalleryIndex + 1} / ${galleryImages.length}`;
            updateGalleryThumbs();
        }

        function openGalleryModal() {
            if (!galleryModal) {
                return;
            }

            updateGalleryImage();
            galleryModal.classList.add("show");
            galleryModal.setAttribute("aria-hidden", "false");
            document.body.classList.add("gallery-open");
            startThumbAutoPlay();
        }

        function closeGalleryModal() {
            if (!galleryModal) {
                return;
            }

            galleryModal.classList.remove("show");
            galleryModal.setAttribute("aria-hidden", "true");
            document.body.classList.remove("gallery-open");
            stopThumbAutoPlay();
        }

        function showPrevGalleryImage() {
            currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
            updateGalleryImage();
        }

        function showNextGalleryImage() {
            currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
            updateGalleryImage();
        }

        if (galleryOpenBtn && galleryModal && galleryImages.length > 0) {
            buildGalleryThumbs();
            updateGalleryImage();

            window.addEventListener("resize", () => {
                buildGalleryThumbs();
                updateGalleryThumbs();
                alignThumbCarouselToActive();
            });

            galleryOpenBtn.addEventListener("click", (e) => {
                e.preventDefault();
                openGalleryModal();
            });

            if (galleryCloseBtn) {
                galleryCloseBtn.addEventListener("click", closeGalleryModal);
            }

            if (galleryPrevBtn) {
                galleryPrevBtn.addEventListener("click", showPrevGalleryImage);
            }

            if (galleryNextBtn) {
                galleryNextBtn.addEventListener("click", showNextGalleryImage);
            }

            galleryModal.addEventListener("click", (e) => {
                if (e.target === galleryModal) {
                    closeGalleryModal();
                }
            });

            document.addEventListener("keydown", (e) => {
                if (!galleryModal.classList.contains("show")) {
                    return;
                }

                if (e.key === "Escape") {
                    closeGalleryModal();
                }

                if (e.key === "ArrowLeft") {
                    showPrevGalleryImage();
                }

                if (e.key === "ArrowRight") {
                    showNextGalleryImage();
                }
            });
        }

        /* OTRO JS */

        // Scroll suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener("click", function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute("href"));
                if (target) {
                    target.scrollIntoView({ behavior: "smooth" });
                }
            });
        });

        /* OTRO JS */

        const scrollBtn = document.getElementById("scrollTopBtn");

        window.addEventListener("scroll", () => {
            if (window.scrollY > 600) {
                scrollBtn.style.display = "block";
            } else {
                scrollBtn.style.display = "none";
            }
        });

        scrollBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        document.addEventListener("DOMContentLoaded", function () {

            const menuToggle = document.getElementById("menuToggle");
            const mobileMenu = document.getElementById("mobileMenu");
            const mobileOverlay = document.getElementById("mobileOverlay");

            if (menuToggle && mobileMenu && mobileOverlay) {
                function closeMobileMenu() {
                    mobileMenu.classList.remove("active");
                    mobileOverlay.classList.remove("active");
                    document.body.classList.remove("menu-open");
                }

                function toggleMobileMenu() {
                    mobileMenu.classList.toggle("active");
                    mobileOverlay.classList.toggle("active");
                    document.body.classList.toggle("menu-open");
                }

                menuToggle.addEventListener("click", function () {
                    toggleMobileMenu();
                });

                mobileOverlay.addEventListener("click", closeMobileMenu);

                document.addEventListener("click", function (event) {
                    var clickInsideMenu = mobileMenu.contains(event.target);
                    var clickOnToggle = menuToggle.contains(event.target);

                    if (!clickInsideMenu && !clickOnToggle) {
                        closeMobileMenu();
                    }
                });

                document.addEventListener("keydown", function (event) {
                    if (event.key === "Escape") {
                        closeMobileMenu();
                    }
                });

                mobileMenu.querySelectorAll("a").forEach(function (link) {
                    link.addEventListener("click", closeMobileMenu);
                });
            }

        });

        function normalizeReviewRating(value) {
            var raw = String(value || "").toLowerCase();
            if (raw.indexOf("excel") !== -1) {
                return { score: 5, text: "Excelente" };
            }
            if (raw.indexOf("normal") !== -1) {
                return { score: 3, text: "Normal" };
            }
            return { score: 1, text: "Pesimo" };
        }

        function saveReviewLocally(form) {
            try {
                var formData = new FormData(form);
                var nameValue = formData.get("Nombre");
                var lastNameValue = formData.get("Apellido");
                var ratingValue = formData.get("Valoración");
                var commentValue = formData.get("Comentario");
                var normalized = normalizeReviewRating(ratingValue);

                var review = {
                    id: "r_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8),
                    name: String(nameValue || "").trim(),
                    lastName: String(lastNameValue || "").trim(),
                    rating: normalized.score,
                    ratingText: normalized.text,
                    comment: String(commentValue || "").trim(),
                    createdAt: new Date().toISOString()
                };

                var storageKey = "trf_reviews";
                var existing = JSON.parse(localStorage.getItem(storageKey) || "[]");
                if (!Array.isArray(existing)) {
                    existing = [];
                }

                existing.unshift(review);
                localStorage.setItem(storageKey, JSON.stringify(existing.slice(0, 300)));
            } catch (err) {
                // Keep form submission flow even if local storage is unavailable.
            }
        }


        document.getElementById("reviewForm").addEventListener("submit", function (e) {

            e.preventDefault();

            const form = this;
            saveReviewLocally(form);

            fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json'
                }
            })
                .then(response => {

                    document.getElementById("reviewGlass").style.display = "none";
                    document.getElementById("successGlass").style.display = "flex";
                    lockReviewModalScroll();
                    form.reset();

                })
                .catch(error => {
                    alert("Error al enviar la reseña");
                });

        });


        function closeSuccessBox() {
            document.getElementById("successGlass").style.display = "none";
            unlockReviewModalScroll();
        }

        /* nuevo */

        document.addEventListener("contextmenu", function (e) {
            e.preventDefault();
        });

        // Ajusta textos de franjas animadas segun idioma detectado o clic en banderas.
        var i18n = {
            es: {
                "hero-sub":           "Fuego &amp; sabor",
                "hero-btn":           "Ver carta",
                "loading":            "Cargando",
                "about-title":        "Sobre nosotros",
                "about-text":         "En The Rebel Flame todo gira en torno al disfrute. Un espacio pensado para sentirse a gusto, donde el sabor, el ambiente y los pequeños detalles se encuentran para crear momentos especiales. Cada plato se prepara con cuidado, respeto por el producto y la intención de que cada visita se sienta cercana, auténtica y memorable. Aquí, comer bien va de la mano con compartir, relajarse y dejarse llevar.",
                "exp-strip-h2":       "Transformamos ideas en experiencias memorables",
                "slide1-title":       "Cocina a fuego lento",
                "slide1-text":        "Sabores intensos y producto fresco.",
                "slide2-title":       "Experiencia sensorial",
                "slide2-text":        "Luz cálida y una atmósfera que invita a quedarse.",
                "slide3-title":       "Ambiente refinado",
                "slide3-text":        "Servicio atento en un espacio elegante y exclusivo.",
                "gallery-btn":        "Ver galería",
                "schedule-title":     "Horario",
                "sch-mon-fri":        "Lunes – Viernes",
                "sch-sat":            "Sábado",
                "sch-sun":            "Domingo",
                "cta-strip-h2":       "Convertimos cada plato en un momento único",
                "nosotros-quote":     "Cada plato nace del fuego y termina en el detalle.",
                "nosotros-text":      "Técnicas precisas, ingredientes seleccionados y una propuesta pensada para disfrutarse sin prisa.",
                "nosotros-cta":       "¡Descubre lo que tenemos preparado para ti!",
                "nosotros-btn":       "VER MENÚ",
                "events-title":       "¡Reserva ahora!",
                "events-lead":        "Creamos los mejores eventos. Diseñamos experiencias a medida con gastronomía de alto nivel.",
                "events-card-title":  "¿Qué te ofrecemos?",
                "events-card-text":   "Sabores que sorprenden y una atmósfera para quedarse.",
                "events-reserve-btn": "Reserva tu mesa",
                "contact-title":      "Visítanos",
                "contact-sub":        "Ven a disfrutar fuego &amp; sabor en el corazón de Madrid.",
                "contact-addr-label": "DIRECCIÓN",
                "contact-phone-label":"TELÉFONO",
                "contact-map-btn":    "Abrir en Google Maps",
                "bar-call":           "Llamar ahora",
                "call-glass-title":   "Llamar a The Rebel Flame",
                "call-glass-btn":     "Llamar ahora",
                "reserve-glass-title":"Elige cómo quieres reservar",
                "reserve-whatsapp-btn":"Reservar por WhatsApp",
                "reserve-call-btn":   "Llamada directa",
                "close-btn":          "Cerrar",
                "review-title":       "¿Cómo fue tu experiencia?",
                "review-text":        "Tu opinión nos ayuda a mejorar cada día.",
                "review-btn":         "Califícanos",
                "review-list-btn":    "Ver reseñas",
                "review-sent":        "✔ Reseña enviada",
                "review-bad":         "Pésimo",
                "review-ok":          "Normal",
                "review-good":        "Excelente",
                "review-name-label":  "Nombre",
                "review-lastname-label":"Apellido",
                "review-submit":      "Enviar reseña",
                "review-textarea":    "Cuéntanos más...",
                "review-name-placeholder": "Escribe tu nombre",
                "review-lastname-placeholder": "Escribe tu apellido",
                "review-close":       "Cerrar",
                "mob-call":           "Llamar ahora",
                "mob-menu":           "Ver carta",
                "mob-reserve":        "Reservar",
                "mob-reviews":        "Reseñas",
                "footer-rights":      "Todos los derechos &copy; 2026 - The Rebel Flame",
                "footer-legal":       "Aviso Legal",
                "footer-privacy":     "Política de Privacidad"
            },
            en: {
                "hero-sub":           "Fire &amp; flavor",
                "hero-btn":           "View menu",
                "loading":            "Loading",
                "about-title":        "About us",
                "about-text":         "At The Rebel Flame everything revolves around enjoyment. A space designed to feel at ease, where flavor, atmosphere and the small details come together to create special moments. Every dish is prepared with care, respect for the product and the intention that each visit feels intimate, authentic and memorable. Here, eating well goes hand in hand with sharing, relaxing and letting go.",
                "exp-strip-h2":       "We turn ideas into memorable experiences",
                "slide1-title":       "Slow-fire cooking",
                "slide1-text":        "Intense flavors and fresh produce.",
                "slide2-title":       "Sensory experience",
                "slide2-text":        "Warm lighting and an atmosphere that invites you to stay.",
                "slide3-title":       "Refined atmosphere",
                "slide3-text":        "Attentive service in an elegant and exclusive space.",
                "gallery-btn":        "View gallery",
                "schedule-title":     "Opening hours",
                "sch-mon-fri":        "Monday – Friday",
                "sch-sat":            "Saturday",
                "sch-sun":            "Sunday",
                "cta-strip-h2":       "We turn every dish into a unique moment",
                "nosotros-quote":     "Every dish is born from fire and finished in detail.",
                "nosotros-text":      "Precise techniques, selected ingredients and a menu designed to be enjoyed without rush.",
                "nosotros-cta":       "Discover what we have in store for you!",
                "nosotros-btn":       "VIEW MENU",
                "events-title":       "Book now!",
                "events-lead":        "We create the best events. We design tailor-made experiences with high-level gastronomy.",
                "events-card-title":  "What do we offer?",
                "events-card-text":   "Flavors that surprise and an atmosphere to stay in.",
                "events-reserve-btn": "Book a table",
                "contact-title":      "Visit us",
                "contact-sub":        "Come enjoy fire &amp; flavor in the heart of Madrid.",
                "contact-addr-label": "ADDRESS",
                "contact-phone-label":"PHONE",
                "contact-map-btn":    "Open in Google Maps",
                "bar-call":           "Call now",
                "call-glass-title":   "Call The Rebel Flame",
                "call-glass-btn":     "Call now",
                "reserve-glass-title":"Choose how you want to book",
                "reserve-whatsapp-btn":"Book via WhatsApp",
                "reserve-call-btn":   "Direct call",
                "close-btn":          "Close",
                "review-title":       "How was your experience?",
                "review-text":        "Your feedback helps us improve every day.",
                "review-btn":         "Rate us",
                "review-list-btn":    "View reviews",
                "review-sent":        "✔ Review sent",
                "review-bad":         "Poor",
                "review-ok":          "Average",
                "review-good":        "Excellent",
                "review-name-label":  "First name",
                "review-lastname-label":"Last name",
                "review-submit":      "Send review",
                "review-textarea":    "Tell us more...",
                "review-name-placeholder": "Enter your first name",
                "review-lastname-placeholder": "Enter your last name",
                "review-close":       "Close",
                "mob-call":           "Call now",
                "mob-menu":           "View menu",
                "mob-reserve":        "Book",
                "mob-reviews":        "Reviews",
                "footer-rights":      "All rights reserved &copy; 2026 - The Rebel Flame",
                "footer-legal":       "Legal Notice",
                "footer-privacy":     "Privacy Policy"
            }
        };

        function applyLang(lang) {
            var texts = i18n[lang] || i18n.es;
            document.querySelectorAll("[data-i18n]").forEach(function (el) {
                var key = el.getAttribute("data-i18n");
                if (texts[key] !== undefined) {
                    // Handle placeholders for form controls that define data-default-placeholder.
                    if ((el.tagName === "TEXTAREA" || el.tagName === "INPUT") && el.hasAttribute("data-default-placeholder")) {
                        el.placeholder = texts[key];
                    } else {
                        el.innerHTML = texts[key];
                    }
                }
            });

            // Fallback translations for nodes that use data-en (e.g., WordPress footer).
            document.querySelectorAll("[data-en]").forEach(function (el) {
                if (!el.dataset.original) {
                    el.dataset.original = el.textContent.trim();
                }
                el.textContent = lang === "en" ? el.dataset.en : el.dataset.original;
            });

            // Keep legal pages aligned with selected language.
            updateLegalPolicyLinks(lang);

            // Extra safety for headings that must always translate
            var ctaHeading = document.querySelector("#cta-strip h2");
            if (ctaHeading && texts["cta-strip-h2"]) {
                ctaHeading.innerHTML = texts["cta-strip-h2"];
            }

            var contactHeading = document.querySelector("#contact-map .contact-left h2");
            if (contactHeading && texts["contact-title"]) {
                contactHeading.innerHTML = texts["contact-title"];
            }
        }

        function getTranslatedUrl(url, lang) {
            if (!url) return url;
            if (lang !== "en") return url;

            try {
                var resolved = new URL(url, window.location.origin);
                resolved.searchParams.set("lang", "en");
                return resolved.toString();
            } catch (_err) {
                return url;
            }
        }

        function updateLegalPolicyLinks(lang) {
            var legalLink = document.querySelector("a[data-i18n='footer-legal'], #footer-site-navigation a[href*='page_id=277']");
            var privacyLink = document.querySelector("a[data-i18n='footer-privacy'], #footer-site-navigation a[href*='page_id=274']");

            [legalLink, privacyLink].forEach(function (link) {
                if (!link) return;
                if (!link.dataset.baseHref) {
                    link.dataset.baseHref = link.getAttribute("href") || "";
                }
                link.setAttribute("href", getTranslatedUrl(link.dataset.baseHref, lang));
            });
        }

        function setExperienceStripLanguage(lang) {
            var top = document.getElementById("marquee-experience-top");
            var bottom = document.getElementById("marquee-experience-bottom");
            if (!top || !bottom) return;
            var es = "Madrid ✶ Fuego ✶ Cócteles ✶ Experiencia ✶ Sabor ✶ ";
            var en = "Madrid ✶ Fire ✶ Cocktails ✶ Experience ✶ Flavor ✶ ";
            var value = (lang === "en" ? en : es).repeat(20);
            top.textContent = value;
            bottom.textContent = value;
        }

        function setCtaStripLanguage(lang) {
            var top = document.getElementById("marquee-cta-top");
            var bottom = document.getElementById("marquee-cta-bottom");
            if (!top || !bottom) return;
            var es = "Ven ya! ✶ ";
            var en = "Come now! ✶ ";
            var value = (lang === "en" ? en : es).repeat(40);
            top.textContent = value;
            bottom.textContent = value;
        }

        function setMarqueeLanguage(lang) {
            setExperienceStripLanguage(lang);
            setCtaStripLanguage(lang);
            applyLang(lang);
        }

        // El lang-switcher y los marquees ya están en el DOM aquí — se inicializa directamente.
        (function () {
            var savedLang = localStorage.getItem("trf_lang") || "es";
            setMarqueeLanguage(savedLang);

            document.querySelectorAll(".lang-switcher .lang-btn").forEach(function (btn) {
                btn.classList.toggle("active", btn.dataset.lang === savedLang);
                btn.addEventListener("click", function () {
                    var lang = this.dataset.lang || "es";
                    localStorage.setItem("trf_lang", lang);
                    setMarqueeLanguage(lang);
                    document.querySelectorAll(".lang-switcher .lang-btn").forEach(function (b) {
                        b.classList.remove("active");
                    });
                    this.classList.add("active");
                });
            });
        })();

