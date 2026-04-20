const burger = document.getElementById("burger");
        burger.addEventListener("click", () => burger.classList.toggle("active"));

        const cards = document.querySelectorAll(".card");
        cards.forEach(card => {
            if (card.classList.contains("final-card")) {
                return;
            }

            card.addEventListener("click", () => {
                cards.forEach(c => c !== card && c.classList.remove("active"));
                card.classList.toggle("active");
            });
        });

        let currentLang = "es";
        const button = document.getElementById("langToggle");

        function getTranslatableElements() {
            return document.querySelectorAll("[data-en]");
        }

        function ensureOriginalTexts() {
            getTranslatableElements().forEach((el) => {
                if (!el.dataset.original) {
                    el.dataset.original = el.textContent.trim();
                }
            });
        }

        // Capture originals for elements currently in the DOM.
        ensureOriginalTexts();

        function getTranslatedUrl(url, lang) {
            if (!url) return url;
            if (lang !== "en") return url;

            try {
                const resolved = new URL(url, window.location.origin);
                resolved.searchParams.set("lang", "en");
                return resolved.toString();
            } catch (_err) {
                return url;
            }
        }

        function updateLegalPolicyLinks(lang) {
            const legalLink = document.querySelector('#footer-site-navigation a[href*="page_id=277"]');
            const privacyLink = document.querySelector('#footer-site-navigation a[href*="page_id=274"]');

            [legalLink, privacyLink].forEach((link) => {
                if (!link) return;
                if (!link.dataset.baseHref) {
                    link.dataset.baseHref = link.getAttribute("href") || "";
                }
                link.setAttribute("href", getTranslatedUrl(link.dataset.baseHref, lang));
            });
        }

        updateLegalPolicyLinks(currentLang);

        button.addEventListener("click", () => {

            // Footer is below the script include in menu.html; refresh list each click.
            ensureOriginalTexts();

            getTranslatableElements().forEach(el => {
                if (currentLang === "es") {
                    el.textContent = el.dataset.en;
                } else {
                    el.textContent = el.dataset.original;
                }
            });

            if (currentLang === "es") {
                button.textContent = "🇬🇧";
                document.documentElement.lang = "en";
                currentLang = "en";
            } else {
                button.textContent = "🇪🇸";
                document.documentElement.lang = "es";
                currentLang = "es";
            }

            updateLegalPolicyLinks(currentLang);

        });

        const infoBtn = document.querySelector(".info-btn");
        const modal = document.getElementById("allergenModal");
        const closeAllergenModalBtn = document.querySelector(".close-modal");

        function closeAllergenModal() {
            if (modal) {
                modal.classList.remove("show");
            }
        }

        if (infoBtn && modal) {
            infoBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                modal.classList.toggle("show");
            });

            // Close when clicking on the modal backdrop (outside the white box).
            modal.addEventListener("click", (e) => {
                if (e.target === modal) {
                    closeAllergenModal();
                }
            });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && modal.classList.contains("show")) {
                    closeAllergenModal();
                }
            });
        }

        if (closeAllergenModalBtn) {
            closeAllergenModalBtn.addEventListener("click", closeAllergenModal);
        }

        const quickNavToggle = document.getElementById("quickNavToggle");
        const quickNavMenu = document.getElementById("quickNavMenu");

        function setQuickNavOpen(isOpen) {
            if (!quickNavToggle || !quickNavMenu) {
                return;
            }

            quickNavToggle.classList.toggle("active", isOpen);
            quickNavMenu.classList.toggle("show", isOpen);
            quickNavToggle.setAttribute("aria-expanded", String(isOpen));
            quickNavMenu.setAttribute("aria-hidden", String(!isOpen));
        }

        if (quickNavToggle && quickNavMenu) {
            quickNavToggle.addEventListener("click", (e) => {
                e.stopPropagation();
                const willOpen = !quickNavMenu.classList.contains("show");
                setQuickNavOpen(willOpen);
            });

            quickNavMenu.addEventListener("click", (e) => {
                e.stopPropagation();
            });

            document.addEventListener("click", (e) => {
                if (!quickNavMenu.classList.contains("show")) {
                    return;
                }

                if (!quickNavMenu.contains(e.target) && e.target !== quickNavToggle) {
                    setQuickNavOpen(false);
                }
            });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && quickNavMenu.classList.contains("show")) {
                    setQuickNavOpen(false);
                }
            });
        }

        const dishImageDir = "./assets/menu-images/";
        const dishItems = document.querySelectorAll(".item");
        const hoverPreviewQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
        const hoverPreview = document.createElement("div");
        const hoverPreviewImage = document.createElement("img");
        let hoverHideTimer = null;
        let hoverLoadToken = 0;

        hoverPreview.className = "dish-hover-preview";
        hoverPreview.setAttribute("aria-hidden", "true");
        hoverPreviewImage.className = "dish-hover-preview-image";
        hoverPreviewImage.alt = "Imagen del platillo";
        hoverPreview.appendChild(hoverPreviewImage);
        document.body.appendChild(hoverPreview);

        function slugifyDishName(value) {
            return value
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "");
        }

        function isHoverPreviewEnabled() {
            return hoverPreviewQuery.matches;
        }

        function clearHoverHideTimer() {
            if (hoverHideTimer) {
                clearTimeout(hoverHideTimer);
                hoverHideTimer = null;
            }
        }

        function hideHoverPreview() {
            clearHoverHideTimer();
            hoverPreview.classList.remove("show");
            hoverPreviewImage.removeAttribute("src");
            hoverPreviewImage.removeAttribute("alt");
        }

        function scheduleHideHoverPreview() {
            clearHoverHideTimer();
            hoverHideTimer = setTimeout(hideHoverPreview, 65);
        }

        function positionHoverPreview(item) {
            const rect = item.getBoundingClientRect();
            const previewWidth = Math.min(Math.max(window.innerWidth * 0.24, 240), 380);
            const previewHeight = previewWidth * (10 / 16);
            const gap = 8;

            let top = rect.top - previewHeight - gap;
            if (top < 8) {
                top = rect.bottom + gap;
            }

            let left = rect.left + 14;
            left = Math.max(8, Math.min(left, window.innerWidth - previewWidth - 8));
            top = Math.max(8, Math.min(top, window.innerHeight - previewHeight - 8));

            hoverPreview.style.setProperty("--dish-hover-left", `${Math.round(left)}px`);
            hoverPreview.style.setProperty("--dish-hover-top", `${Math.round(top)}px`);
        }

        function resolveDishImage(item) {
            const titleNode = item.querySelector(".item-left .item-text");
            const dishName = titleNode ? titleNode.textContent.trim() : "Platillo";
            const customFileName = item.getAttribute("data-image");
            const customExtension = item.getAttribute("data-image-ext");
            const fileBaseName = customFileName || slugifyDishName(dishName);
            const extensions = customExtension ? [customExtension] : ["jpg", "png", "webp", "jfif"];

            return {
                dishName,
                sources: extensions.map((ext) => `${dishImageDir}${fileBaseName}.${ext}`)
            };
        }

        function loadDishPreviewImage(item) {
            const resolved = resolveDishImage(item);
            const loadToken = ++hoverLoadToken;

            function tryLoad(index) {
                if (index >= resolved.sources.length) {
                    if (loadToken === hoverLoadToken) {
                        hideHoverPreview();
                    }
                    return;
                }

                const testImage = new Image();
                testImage.onload = function () {
                    if (loadToken !== hoverLoadToken) {
                        return;
                    }

                    hoverPreviewImage.src = resolved.sources[index];
                    hoverPreviewImage.alt = `Imagen de ${resolved.dishName}`;
                    hoverPreview.classList.add("show");
                };
                testImage.onerror = function () {
                    tryLoad(index + 1);
                };
                testImage.src = resolved.sources[index];
            }

            tryLoad(0);
        }

        function showHoverPreview(item) {
            if (!isHoverPreviewEnabled() || !item.hasAttribute("data-image")) {
                hideHoverPreview();
                return;
            }

            clearHoverHideTimer();
            positionHoverPreview(item);
            loadDishPreviewImage(item);
        }

        dishItems.forEach((item) => {
            item.addEventListener("mouseenter", () => {
                showHoverPreview(item);
            });

            item.addEventListener("mouseleave", () => {
                if (!isHoverPreviewEnabled()) {
                    return;
                }

                scheduleHideHoverPreview();
            });

            // Prevent toggling card collapse when clicking inside a dish row.
            item.addEventListener("click", (e) => {
                e.stopPropagation();
            });
        });

        if (hoverPreviewQuery.addEventListener) {
            hoverPreviewQuery.addEventListener("change", () => {
                hideHoverPreview();
            });
        }

        window.addEventListener("scroll", hideHoverPreview, { passive: true });
        window.addEventListener("resize", hideHoverPreview);