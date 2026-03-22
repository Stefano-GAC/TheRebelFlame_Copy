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
                button.textContent = "🇬🇧 EN";
                document.documentElement.lang = "en";
                currentLang = "en";
            } else {
                button.textContent = "🇪🇸 ES";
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
        const dishModal = document.getElementById("dishModal");
        const dishModalTitle = document.getElementById("dishModalTitle");
        const dishModalImage = document.getElementById("dishModalImage");
        const dishModalHint = document.getElementById("dishModalHint");
        const dishModalCounter = document.getElementById("dishModalCounter");
        const dishImageWrap = document.querySelector(".dish-image-wrap");
        const dishSectionTransition = document.getElementById("dishSectionTransition");
        const dishSectionFromIcon = document.getElementById("dishSectionFromIcon");
        const dishSectionFrom = document.getElementById("dishSectionFrom");
        const dishSectionToIcon = document.getElementById("dishSectionToIcon");
        const dishSectionTo = document.getElementById("dishSectionTo");
        const closeDishModalBtn = document.querySelector(".dish-close-modal");
        const prevDishModalBtn = document.querySelector(".dish-nav-prev");
        const nextDishModalBtn = document.querySelector(".dish-nav-next");
        const dishItems = document.querySelectorAll(".item");
        const dishItemsWithImages = Array.from(dishItems).filter(item => item.hasAttribute("data-image"));
        let currentDishIndex = -1;
        let isSectionTransitioning = false;
        let sectionTransitionTimer = null;
        let touchStartX = 0;
        let touchStartY = 0;
        let touchDeltaX = 0;
        let touchDeltaY = 0;
        const sectionTransitionDuration = 1300;

        function slugifyDishName(value) {
            return value
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "");
        }

        function getDishTitle(item) {
            const titleNode = item.querySelector(".item-left .item-text");
            return titleNode ? titleNode.textContent.trim() : "Platillo";
        }

        function getDishSectionLabel(item) {
            const cardTitle = item.closest(".card")?.querySelector("h2");
            return cardTitle ? cardTitle.textContent.trim() : "Carta";
        }

        function getDishSectionIcon(item) {
            const card = item.closest(".card");

            if (!card) {
                return "🍽️";
            }

            if (card.classList.contains("happy")) {
                return "🍽️";
            }

            if (card.classList.contains("bar")) {
                return "🍔";
            }

            if (card.classList.contains("day")) {
                return "🍰";
            }

            if (card.classList.contains("dinner")) {
                return "🔥";
            }

            return "🍽️";
        }

        function getDishSectionMeta(item) {
            return {
                label: getDishSectionLabel(item),
                icon: getDishSectionIcon(item)
            };
        }

        function setPageScrollLocked(isLocked) {
            document.documentElement.classList.toggle("modal-open", isLocked);
            document.body.classList.toggle("modal-open", isLocked);
        }

        function closeDishModal() {
            dishModal.classList.remove("show");
            dishModal.setAttribute("aria-hidden", "true");
            setPageScrollLocked(false);
            currentDishIndex = -1;
            isSectionTransitioning = false;

            if (sectionTransitionTimer) {
                clearTimeout(sectionTransitionTimer);
                sectionTransitionTimer = null;
            }

            dishSectionTransition.classList.remove("show");
            dishSectionTransition.setAttribute("aria-hidden", "true");
        }

        function showSectionTransition(fromSection, toSection, onFinish) {
            if (!dishSectionTransition) {
                onFinish();
                return;
            }

            isSectionTransitioning = true;
            dishSectionFromIcon.textContent = fromSection.icon;
            dishSectionFrom.textContent = fromSection.label;
            dishSectionToIcon.textContent = toSection.icon;
            dishSectionTo.textContent = toSection.label;
            dishSectionTransition.classList.add("show");
            dishSectionTransition.setAttribute("aria-hidden", "false");

            sectionTransitionTimer = setTimeout(() => {
                dishSectionTransition.classList.remove("show");
                dishSectionTransition.setAttribute("aria-hidden", "true");
                isSectionTransitioning = false;
                onFinish();
            }, sectionTransitionDuration);
        }

        function updateDishNavigationState() {
            const hasGallery = dishItemsWithImages.length > 0 && currentDishIndex >= 0;

            prevDishModalBtn.disabled = !hasGallery || currentDishIndex === 0;
            nextDishModalBtn.disabled = !hasGallery || currentDishIndex === dishItemsWithImages.length - 1;

            if (!hasGallery) {
                dishModalCounter.textContent = "";
                return;
            }

            dishModalCounter.textContent = `${currentDishIndex + 1} / ${dishItemsWithImages.length}`;
        }

        function loadDishImage(fileBaseName, displayName, extensionIndex, extensions) {
            const ext = extensions[extensionIndex];
            const src = `${dishImageDir}${fileBaseName}.${ext}`;

            dishModalImage.classList.remove("is-visible");

            dishModalImage.onerror = () => {
                if (extensionIndex + 1 < extensions.length) {
                    loadDishImage(fileBaseName, displayName, extensionIndex + 1, extensions);
                    return;
                }

                dishModalImage.style.display = "none";
                dishModalHint.textContent = `No encontré imagen para "${displayName}". Añádela en assets/menu-images/ usando ${fileBaseName}.jpg, ${fileBaseName}.png, ${fileBaseName}.webp o ${fileBaseName}.jfif.`;
            };

            dishModalImage.onload = () => {
                dishModalImage.style.display = "block";
                dishModalImage.classList.add("is-visible");
                dishModalHint.textContent = "";
            };

            dishModalImage.src = src;
        }

        function openDishModal(item) {
            const dishName = getDishTitle(item);
            const customFileName = item.getAttribute("data-image");
            const customExtension = item.getAttribute("data-image-ext");
            const fileBaseName = customFileName || slugifyDishName(dishName);
            const extensions = customExtension ? [customExtension] : ["jpg", "png", "webp", "jfif"];

            currentDishIndex = dishItemsWithImages.indexOf(item);

            dishModalTitle.textContent = dishName;
            dishModalImage.alt = `Imagen de ${dishName}`;
            dishModalHint.textContent = "Cargando imagen...";
            dishModalImage.style.display = "block";
            dishModal.classList.add("show");
            dishModal.setAttribute("aria-hidden", "false");
            setPageScrollLocked(true);
            updateDishNavigationState();

            loadDishImage(fileBaseName, dishName, 0, extensions);
        }

        function navigateDish(step) {
            if (currentDishIndex < 0 || isSectionTransitioning) {
                return;
            }

            const nextIndex = currentDishIndex + step;
            if (nextIndex < 0 || nextIndex >= dishItemsWithImages.length) {
                return;
            }

            const currentItem = dishItemsWithImages[currentDishIndex];
            const nextItem = dishItemsWithImages[nextIndex];
            const fromSection = getDishSectionMeta(currentItem);
            const toSection = getDishSectionMeta(nextItem);

            if (fromSection.label !== toSection.label) {
                showSectionTransition(fromSection, toSection, () => {
                    openDishModal(nextItem);
                });
                return;
            }

            openDishModal(nextItem);
        }

        function resetTouchState() {
            touchStartX = 0;
            touchStartY = 0;
            touchDeltaX = 0;
            touchDeltaY = 0;
        }

        dishItems.forEach(item => {
            item.setAttribute("role", "button");
            item.setAttribute("tabindex", "0");

            item.addEventListener("click", (e) => {
                e.stopPropagation();
                openDishModal(item);
            });

            item.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    openDishModal(item);
                }
            });
        });

        closeDishModalBtn.addEventListener("click", closeDishModal);
        prevDishModalBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            navigateDish(-1);
        });
        nextDishModalBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            navigateDish(1);
        });

        dishModal.addEventListener("click", (e) => {
            if (e.target === dishModal) {
                closeDishModal();
            }
        });

        dishImageWrap.addEventListener("touchstart", (e) => {
            if (!dishModal.classList.contains("show") || e.touches.length !== 1) {
                return;
            }

            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            touchDeltaX = 0;
            touchDeltaY = 0;
        }, { passive: true });

        dishImageWrap.addEventListener("touchmove", (e) => {
            if (!dishModal.classList.contains("show") || e.touches.length !== 1 || touchStartX === 0) {
                return;
            }

            touchDeltaX = e.touches[0].clientX - touchStartX;
            touchDeltaY = e.touches[0].clientY - touchStartY;

            if (Math.abs(touchDeltaX) > Math.abs(touchDeltaY) && Math.abs(touchDeltaX) > 12) {
                e.preventDefault();
            }
        }, { passive: false });

        dishImageWrap.addEventListener("touchend", () => {
            if (!dishModal.classList.contains("show") || touchStartX === 0) {
                resetTouchState();
                return;
            }

            const isHorizontalSwipe = Math.abs(touchDeltaX) > Math.abs(touchDeltaY);
            const swipeThreshold = 50;

            if (isHorizontalSwipe && Math.abs(touchDeltaX) >= swipeThreshold) {
                navigateDish(touchDeltaX < 0 ? 1 : -1);
            }

            resetTouchState();
        });

        dishImageWrap.addEventListener("touchcancel", resetTouchState);

        document.addEventListener("keydown", (e) => {
            if (!dishModal.classList.contains("show")) {
                return;
            }

            if (e.key === "Escape") {
                closeDishModal();
            }

            if (e.key === "ArrowLeft") {
                navigateDish(-1);
            }

            if (e.key === "ArrowRight") {
                navigateDish(1);
            }
        });