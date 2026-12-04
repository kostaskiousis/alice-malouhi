/* =========================================================
   ALICE MALOUHI
   ONLINE ARABIC LESSONS
========================================================= */

/* =========================================================
   GLOBAL ELEMENTS
========================================================= */

const menuToggle = document.getElementById("menuToggle");
const menuOverlay = document.getElementById("menuOverlay");

/* =========================================================
   PAGE LOAD
========================================================= */

window.addEventListener("DOMContentLoaded", () => {
    requestAnimationFrame(() => {
        document.body.classList.add("page-ready");
    });

    handleInitialHash();
});

/* =========================================================
   INITIAL HASH
========================================================= */

function handleInitialHash() {
    if (!window.location.hash) {
        return;
    }

    const target = getHashTarget(window.location.hash);
    if (!target) {
        return;
    }

    setTimeout(() => {
        const headerOffset = 100;

        const position = target.getBoundingClientRect().top + window.scrollY - headerOffset;

        window.scrollTo({
            top: position,
            behavior: reducedMotion.matches ? "auto" : "smooth"
        });
    }, reducedMotion.matches ? 0 : 450);
}

/* =========================================================
   FULLSCREEN MENU
========================================================= */

const menuBackground = document.querySelectorAll(
    ".skip-link, .brand-area, .header-book-button, main, footer"
);
const menuLinks = menuOverlay ? [...menuOverlay.querySelectorAll("a[href]")] : [];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setMenuOpen(open, restoreFocus = true) {
    if (!menuToggle || !menuOverlay) {
        return;
    }

    menuOverlay.classList.toggle("open", open);
    menuToggle.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Κλείσιμο μενού" : "Άνοιγμα μενού");

    if (open) {
        menuOverlay.inert = false;
        menuOverlay.removeAttribute("aria-hidden");
        menuLinks[0]?.focus({ preventScroll: true });
    } else {
        if (restoreFocus || menuOverlay.contains(document.activeElement)) {
            menuToggle.focus({ preventScroll: true });
        }
        menuOverlay.inert = true;
        menuOverlay.setAttribute("aria-hidden", "true");
    }

    menuBackground.forEach((element) => {
        element.inert = open;
    });
}

function closeMenu() {
    setMenuOpen(false);
}

if (menuToggle && menuOverlay) {
    menuToggle.addEventListener("click", () => {
        setMenuOpen(!menuOverlay.classList.contains("open"));
    });

    menuLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (!menuOverlay.classList.contains("open")) {
            return;
        }
        if (event.key === "Escape") {
            event.preventDefault();
            closeMenu();
        } else if (event.key === "Tab") {
            const focusable = [menuToggle, ...menuLinks];
            const index = focusable.indexOf(document.activeElement);
            if (index === -1 || (event.shiftKey && index === 0) ||
                (!event.shiftKey && index === focusable.length - 1)) {
                event.preventDefault();
                focusable[event.shiftKey ? focusable.length - 1 : 0].focus();
            }
        }
    });
}

/* =========================================================
   REVEAL ON SCROLL
========================================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
        element.classList.add("reveal-pending");
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
}

/* =========================================================
   PAGE TRANSITIONS
========================================================= */

const pageLinks = document.querySelectorAll(".page-link");

pageLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");

        if (!href || href.startsWith("#")) {
            return;
        }

        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }

        if (link.target === "_blank") {
            return;
        }

        event.preventDefault();

        document.body.classList.add("page-leaving");

        setTimeout(() => {
            window.location.href = href;
        }, reducedMotion.matches ? 0 : 420);
    });
});

/* =========================================================
   SAME-PAGE LINKS
========================================================= */

const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        if (link.classList.contains("skip-link") || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
            return;
        }
        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = getHashTarget(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        if (!target.hasAttribute("tabindex")) {
            target.setAttribute("tabindex", "-1");
        }
        target.focus({ preventScroll: true });
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - 100;

        window.scrollTo({
            top: targetPosition,
            behavior: reducedMotion.matches ? "auto" : "smooth"
        });
    });
});

/* =========================================================
   ABOUT PAGE ACTIVE CHAPTER
========================================================= */

const trackedSections = document.querySelectorAll(".tracked-section");

const chapterDots = document.querySelectorAll(".chapter-dot");

if (trackedSections.length > 0 && chapterDots.length > 0) {
    const updateChapter = () => {
        let currentSection = trackedSections[0].getAttribute("id");

        trackedSections.forEach((section) => {
            const rectangle = section.getBoundingClientRect();

            if (
                rectangle.top <= window.innerHeight * 0.42 &&
                rectangle.bottom > window.innerHeight * 0.42
            ) {
                currentSection = section.getAttribute("id");
            }
        });

        chapterDots.forEach((dot) => {
            dot.classList.toggle("active", dot.dataset.section === currentSection);
        });

        const lightSections = ["experience", "education", "training"];

        document.body.classList.toggle("light-chapter", lightSections.includes(currentSection));
    };

    window.addEventListener("scroll", updateChapter, {
        passive: true
    });

    window.addEventListener("resize", updateChapter);

    updateChapter();
}

/* =========================================================
   READY
========================================================= */

console.log("Alice Malouhi Arabic lessons website loaded successfully.");
function getHashTarget(hash) {
    try {
        return document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
        return null;
    }
}
window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
    document.body.classList.add("page-ready");
    if (menuToggle && menuOverlay && menuOverlay.classList.contains("open")) {
        setMenuOpen(false, false);
    }
});
