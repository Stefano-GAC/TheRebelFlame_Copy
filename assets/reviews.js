(function () {
    var STORAGE_KEY = "trf_reviews";
    var LANG_STORAGE_KEY = "trf_lang";

    var sortSelect = document.getElementById("sortSelect");
    var ratingFilter = document.getElementById("ratingFilter");
    var searchInput = document.getElementById("searchInput");
    var listEl = document.getElementById("reviewsList");
    var statsEl = document.getElementById("reviewsStats");
    var reserveBtn = document.getElementById("reserveBtn");
    var callGlass = document.getElementById("reviewsCallGlass");
    var closeCallModalBtn = document.getElementById("closeCallModal");
    var langButtons = document.querySelectorAll(".reviews-lang-btn");
    var currentLang = localStorage.getItem(LANG_STORAGE_KEY) || "es";

    var i18n = {
        es: {
            pageTitle: "Reseñas - The Rebel Flame",
            backHomeAria: "Volver al inicio",
            heroTitle: "Reseñas de clientes",
            heroSubtitle: "Opiniones reales de quienes visitaron The Rebel Flame.",
            sortLabel: "Ordenar",
            sortRecent: "Más recientes",
            sortBest: "Mejor valoradas",
            sortWorst: "Peor valoradas",
            sortOldest: "Más antiguas",
            filterLabel: "Filtro",
            filterAll: "Todas",
            filterExcellent: "Excelente",
            filterNormal: "Normal",
            filterBad: "Pésimo",
            searchLabel: "Buscar",
            searchPlaceholder: "Buscar en comentarios o nombres",
            reserveBtn: "Reservar mesa",
            menuBtn: "Ver carta",
            callTitle: "Llamar a The Rebel Flame",
            callBtn: "Llamar ahora",
            closeBtn: "Cerrar",
            noDate: "Sin fecha",
            average: "Promedio",
            excellentPlural: "Excelentes",
            latestFive: "Últimas 5",
            emptyState: "Aún no hay reseñas para mostrar con estos filtros.",
            noComment: "Sin comentario",
            client: "Cliente",
            ratingExcellent: "Excelente",
            ratingNormal: "Normal",
            ratingBad: "Pésimo",
            dateLocale: "es-ES"
        },
        en: {
            pageTitle: "Reviews - The Rebel Flame",
            backHomeAria: "Back to home",
            heroTitle: "Customer reviews",
            heroSubtitle: "Real opinions from guests who visited The Rebel Flame.",
            sortLabel: "Sort",
            sortRecent: "Most recent",
            sortBest: "Best rated",
            sortWorst: "Lowest rated",
            sortOldest: "Oldest",
            filterLabel: "Filter",
            filterAll: "All",
            filterExcellent: "Excellent",
            filterNormal: "Average",
            filterBad: "Poor",
            searchLabel: "Search",
            searchPlaceholder: "Search comments or names",
            reserveBtn: "Book a table",
            menuBtn: "View menu",
            callTitle: "Call The Rebel Flame",
            callBtn: "Call now",
            closeBtn: "Close",
            noDate: "No date",
            average: "Average",
            excellentPlural: "Excellent",
            latestFive: "Latest 5",
            emptyState: "There are no reviews to show with these filters yet.",
            noComment: "No comment",
            client: "Guest",
            ratingExcellent: "Excellent",
            ratingNormal: "Average",
            ratingBad: "Poor",
            dateLocale: "en-GB"
        }
    };

    function t(key) {
        var dict = i18n[currentLang] || i18n.es;
        return dict[key] || i18n.es[key] || key;
    }

    function openCallModal() {
        if (!callGlass) return;
        callGlass.classList.add("active");
        callGlass.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeCallModal() {
        if (!callGlass) return;
        callGlass.classList.remove("active");
        callGlass.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function loadReviews() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return [];
            var parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (err) {
            return [];
        }
    }

    function ratingLabel(value) {
        if (value >= 5) return t("ratingExcellent");
        if (value >= 3) return t("ratingNormal");
        return t("ratingBad");
    }

    function ratingFace(value) {
        if (value >= 5) return t("ratingExcellent");
        if (value >= 3) return t("ratingNormal");
        return t("ratingBad");
    }

    function formatDate(iso) {
        var date = new Date(iso);
        if (isNaN(date.getTime())) return t("noDate");
        return new Intl.DateTimeFormat(t("dateLocale"), {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }).format(date);
    }

    function renderStats(reviews) {
        if (!reviews.length) {
            statsEl.innerHTML = "";
            return;
        }

        var avg = reviews.reduce(function (acc, r) { return acc + (r.rating || 0); }, 0) / reviews.length;
        var excellent = reviews.filter(function (r) { return (r.rating || 0) >= 5; }).length;
        var recent = reviews
            .slice()
            .sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); })
            .slice(0, 5).length;

        statsEl.innerHTML = [
            '<article class="stat-card"><div class="label">' + t("average") + '</div><div class="value">' + avg.toFixed(1) + '/5</div></article>',
            '<article class="stat-card"><div class="label">' + t("excellentPlural") + '</div><div class="value">' + excellent + '</div></article>',
            '<article class="stat-card"><div class="label">' + t("latestFive") + '</div><div class="value">' + recent + '</div></article>'
        ].join("");
    }

    function applyFilters(items) {
        var filtered = items.slice();
        var selected = ratingFilter.value;
        var query = searchInput.value.trim().toLowerCase();

        if (selected === "excellent") {
            filtered = filtered.filter(function (r) { return (r.rating || 0) >= 5; });
        }

        if (selected === "normal") {
            filtered = filtered.filter(function (r) { return (r.rating || 0) >= 3 && (r.rating || 0) < 5; });
        }

        if (selected === "bad") {
            filtered = filtered.filter(function (r) { return (r.rating || 0) < 3; });
        }

        if (query) {
            filtered = filtered.filter(function (r) {
                var author = ((r.name || "") + " " + (r.lastName || "")).trim();
                var text = ((r.comment || "") + " " + (r.ratingText || "") + " " + author).toLowerCase();
                return text.indexOf(query) !== -1;
            });
        }

        if (sortSelect.value === "recent") {
            filtered.sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
        }

        if (sortSelect.value === "oldest") {
            filtered.sort(function (a, b) { return new Date(a.createdAt) - new Date(b.createdAt); });
        }

        if (sortSelect.value === "best") {
            filtered.sort(function (a, b) { return (b.rating || 0) - (a.rating || 0) || (new Date(b.createdAt) - new Date(a.createdAt)); });
        }

        if (sortSelect.value === "worst") {
            filtered.sort(function (a, b) { return (a.rating || 0) - (b.rating || 0) || (new Date(b.createdAt) - new Date(a.createdAt)); });
        }

        return filtered;
    }

    function renderList(items) {
        if (!items.length) {
            listEl.innerHTML = '<article class="empty-state">' + t("emptyState") + '</article>';
            return;
        }

        listEl.innerHTML = items.map(function (r) {
            var rating = r.rating || 0;
            var comment = (r.comment || "").trim() || t("noComment");
            var author = ((r.name || "") + " " + (r.lastName || "")).trim() || t("client");

            return [
                '<article class="review-card">',
                '<div class="review-top">',
                '<div class="review-meta">',
                '<div class="review-rating"><span>' + ratingFace(rating) + '</span><span>' + ratingLabel(rating) + ' (' + rating + '/5)</span></div>',
                '<div class="review-author">' + escapeHtml(author) + '</div>',
                '</div>',
                '<div class="review-date">' + formatDate(r.createdAt) + '</div>',
                '</div>',
                '<p class="review-comment">' + escapeHtml(comment) + '</p>',
                '</article>'
            ].join("");
        }).join("");
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/\"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function refresh() {
        var all = loadReviews();
        renderStats(all);
        renderList(applyFilters(all));
    }

    function applyLanguage() {
        document.documentElement.lang = currentLang;
        document.title = t("pageTitle");

        document.querySelectorAll("[data-i18n]").forEach(function (element) {
            var key = element.getAttribute("data-i18n");
            var text = t(key.replace(/-([a-z])/g, function (_, letter) { return letter.toUpperCase(); }));
            if (element.tagName === "OPTION") {
                element.textContent = text;
            } else if (element.childNodes.length && element.childNodes[0] && element.childNodes[0].nodeType === 3) {
                element.childNodes[0].nodeValue = text;
            } else {
                element.textContent = text;
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
            var key = element.getAttribute("data-i18n-placeholder");
            element.placeholder = t(key.replace(/-([a-z])/g, function (_, letter) { return letter.toUpperCase(); }));
        });

        document.querySelectorAll("[data-i18n-aria-label]").forEach(function (element) {
            var key = element.getAttribute("data-i18n-aria-label");
            element.setAttribute("aria-label", t(key.replace(/-([a-z])/g, function (_, letter) { return letter.toUpperCase(); })));
        });

        langButtons.forEach(function (button) {
            button.classList.toggle("active", button.getAttribute("data-lang") === currentLang);
        });

        refresh();
    }

    sortSelect.addEventListener("change", refresh);
    ratingFilter.addEventListener("change", refresh);
    searchInput.addEventListener("input", refresh);

    if (reserveBtn) {
        reserveBtn.addEventListener("click", function (event) {
            event.preventDefault();
            openCallModal();
        });
    }

    if (closeCallModalBtn) {
        closeCallModalBtn.addEventListener("click", closeCallModal);
    }

    if (callGlass) {
        callGlass.addEventListener("click", function (event) {
            if (event.target === callGlass) {
                closeCallModal();
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeCallModal();
        }
    });

    langButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            currentLang = button.getAttribute("data-lang") || "es";
            localStorage.setItem(LANG_STORAGE_KEY, currentLang);
            applyLanguage();
        });
    });

    applyLanguage();
})();
