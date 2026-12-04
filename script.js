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
        const headerOffset = (document.querySelector(".site-header")?.offsetHeight || 96) + 16;

        const position = target.getBoundingClientRect().top + window.scrollY - headerOffset;

        window.scrollTo({
            top: position,
            behavior: reducedMotion.matches ? "auto" : "smooth"
        });
    }, 0);
}

/* =========================================================
   FULLSCREEN MENU
========================================================= */

const menuBackground = document.querySelectorAll(
    ".skip-link, .brand-area, .header-book-button, .theme-toggle, main, footer"
);
const menuLinks = menuOverlay ? [...menuOverlay.querySelectorAll("a[href]")] : [];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setMenuOpen(open, restoreFocus = true) {
    if (!menuToggle || !menuOverlay) {
        return;
    }

    menuToggle.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Κλείσιμο μενού" : "Άνοιγμα μενού");

    if (open) {
        // Expose the overlay, remove its inert attribute, then isolate the background.
        menuOverlay.removeAttribute("inert");
        menuOverlay.removeAttribute("aria-hidden");
        menuOverlay.classList.add("open");
        menuBackground.forEach(element => {
            if (!element.contains(menuOverlay) && !element.contains(menuToggle)) {
                element.setAttribute("inert", "");
            }
        });
        // The overlay is now displayed synchronously; visual animation is independent.
        const firstLink = menuLinks[0];
        if (firstLink) {
            firstLink.focus({ preventScroll: true });
            if (document.activeElement !== firstLink) {
                requestAnimationFrame(() => {
                    if (menuOverlay.classList.contains("open") &&
                        document.activeElement === menuToggle) {
                        firstLink.focus({ preventScroll: true });
                    }
                });
            }
        }
    } else {
        // Restore focus before hiding an overlay that contains the active element.
        if (restoreFocus || menuOverlay.contains(document.activeElement)) {
            menuToggle.focus({ preventScroll: true });
        }
        menuOverlay.setAttribute("inert", "");
        menuOverlay.setAttribute("aria-hidden", "true");
        menuOverlay.classList.remove("open");
        menuBackground.forEach(element => element.removeAttribute("inert"));
    }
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
    // Keep initially visible content painted; animate only elements below the viewport.
    const belowViewport = [...revealElements].filter(
        (element) => element.getBoundingClientRect().top >= window.innerHeight
    );
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    entry.target.classList.remove("reveal-pending");

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.01,
            rootMargin: "0px"
        }
    );

    belowViewport.forEach((element) => {
        element.classList.add("reveal-pending");
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
}

/* Page navigation is native. CSS cross-document view transitions are progressive
   enhancement; unsupported browsers navigate immediately without a timer. */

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
        const headerOffset = (document.querySelector(".site-header")?.offsetHeight || 96) + 16;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerOffset;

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

    let chapterFrame = null;
    const scheduleChapterUpdate = () => {
        if (chapterFrame !== null) {
            return;
        }
        chapterFrame = requestAnimationFrame(() => {
            chapterFrame = null;
            updateChapter();
        });
    };

    window.addEventListener("scroll", scheduleChapterUpdate, { passive: true });
    window.addEventListener("resize", scheduleChapterUpdate);

    updateChapter();
}

/* =========================================================
   READY
========================================================= */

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

/* Reading progress: no tracking, one update per animation frame. */
const progressHeader = document.querySelector(".site-header");
if (progressHeader) {
    const track = document.createElement("div");
    track.className = "scroll-progress";
    track.setAttribute("aria-hidden", "true");
    const fill = document.createElement("div");
    fill.className = "scroll-progress-fill";
    track.append(fill);
    progressHeader.append(track);
    let progressFrame = null;
    const updateProgress = () => {
        progressFrame = null;
        const root = document.scrollingElement || document.documentElement;
        const max = root.scrollHeight - root.clientHeight;
        const fraction = max > 0 ? Math.max(0, Math.min(1, root.scrollTop / max)) : 0;
        fill.style.transform = "scaleX(" + fraction + ")";
    };
    const scheduleProgress = () => {
        if (progressFrame === null) progressFrame = requestAnimationFrame(updateProgress);
    };
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);
    window.addEventListener("pageshow", scheduleProgress);
    if ("ResizeObserver" in window) {
        const observer = new ResizeObserver(scheduleProgress);
        observer.observe(document.body);
    }
    scheduleProgress();
}
