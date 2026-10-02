/* =========================================
   ELEMENTS
========================================= */

const menuToggle =
    document.getElementById("menuToggle");

const menuOverlay =
    document.getElementById("menuOverlay");


/* =========================================
   PAGE LOAD
========================================= */

window.addEventListener(
    "DOMContentLoaded",
    () => {

        requestAnimationFrame(
            () => {

                document.body.classList.add(
                    "page-ready"
                );

            }
        );


        /*
         * Αν έχουμε ανοίξει άλλη σελίδα
         * κατευθείαν σε section,
         * π.χ. courses.html#french,
         * διορθώνουμε το scroll
         * για το fixed header.
         */

        if (window.location.hash) {

            const target =
                document.querySelector(
                    window.location.hash
                );


            if (target) {

                setTimeout(
                    () => {

                        const headerOffset =
                            100;


                        const position =
                            target
                                .getBoundingClientRect()
                                .top +
                            window.scrollY -
                            headerOffset;


                        window.scrollTo(
                            {
                                top: position,
                                behavior: "smooth"
                            }
                        );

                    },
                    450
                );

            }

        }

    }
);


/* =========================================
   FULLSCREEN MENU
========================================= */

if (
    menuToggle &&
    menuOverlay
) {

    menuToggle.addEventListener(
        "click",
        () => {

            const menuIsOpen =
                menuOverlay.classList.toggle(
                    "open"
                );


            menuToggle.classList.toggle(
                "open"
            );


            document.body.classList.toggle(
                "menu-open",
                menuIsOpen
            );


            menuToggle.setAttribute(
                "aria-expanded",
                menuIsOpen
            );

        }
    );


    const menuLinks =
        menuOverlay.querySelectorAll("a");


    menuLinks.forEach(
        (link) => {

            link.addEventListener(
                "click",
                () => {

                    menuOverlay.classList.remove(
                        "open"
                    );


                    menuToggle.classList.remove(
                        "open"
                    );


                    document.body.classList.remove(
                        "menu-open"
                    );


                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }
            );

        }
    );


    document.addEventListener(
        "keydown",
        (event) => {

            if (
                event.key === "Escape" &&
                menuOverlay.classList.contains(
                    "open"
                )
            ) {

                menuOverlay.classList.remove(
                    "open"
                );


                menuToggle.classList.remove(
                    "open"
                );


                document.body.classList.remove(
                    "menu-open"
                );


                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }
    );

}


/* =========================================
   REVEAL ON SCROLL
========================================= */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


if (
    "IntersectionObserver"
    in window
) {

    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "visible"
                            );


                            observer.unobserve(
                                entry.target
                            );

                        }

                    }
                );

            },
            {
                threshold: 0.12,

                rootMargin:
                    "0px 0px -40px 0px"
            }
        );


    revealElements.forEach(
        (element) => {

            revealObserver.observe(
                element
            );

        }
    );

} else {

    revealElements.forEach(
        (element) => {

            element.classList.add(
                "visible"
            );

        }
    );

}


/* =========================================
   CROSS PAGE TRANSITIONS
========================================= */

const pageLinks =
    document.querySelectorAll(
        ".page-link"
    );


pageLinks.forEach(
    (link) => {

        link.addEventListener(
            "click",
            (event) => {

                const href =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !href ||
                    href.startsWith("#")
                ) {

                    return;

                }


                if (
                    event.ctrlKey ||
                    event.metaKey ||
                    event.shiftKey ||
                    event.altKey
                ) {

                    return;

                }


                if (
                    link.target === "_blank"
                ) {

                    return;

                }


                event.preventDefault();


                document.body.classList.add(
                    "page-leaving"
                );


                setTimeout(
                    () => {

                        window.location.href =
                            href;

                    },
                    420
                );

            }
        );

    }
);


/* =========================================
   SAME PAGE SMOOTH SCROLL
========================================= */

const anchorLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


anchorLinks.forEach(
    (link) => {

        link.addEventListener(
            "click",
            (event) => {

                const targetId =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !targetId ||
                    targetId === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) {

                    return;

                }


                event.preventDefault();


                const headerOffset =
                    100;


                const targetPosition =
                    target
                        .getBoundingClientRect()
                        .top +
                    window.scrollY -
                    headerOffset;


                window.scrollTo(
                    {
                        top:
                            targetPosition,

                        behavior:
                            "smooth"
                    }
                );

            }
        );

    }
);


/* =========================================
   ABOUT ACTIVE CHAPTER
========================================= */

const trackedSections =
    document.querySelectorAll(
        ".tracked-section"
    );

const chapterDots =
    document.querySelectorAll(
        ".chapter-dot"
    );


if (
    trackedSections.length > 0 &&
    chapterDots.length > 0
) {

    const updateChapter =
        () => {

            let currentSection =
                trackedSections[0]
                    .getAttribute("id");


            trackedSections.forEach(
                (section) => {

                    const rectangle =
                        section.getBoundingClientRect();


                    if (
                        rectangle.top <=
                            window.innerHeight * 0.42 &&
                        rectangle.bottom >
                            window.innerHeight * 0.42
                    ) {

                        currentSection =
                            section.getAttribute(
                                "id"
                            );

                    }

                }
            );


            chapterDots.forEach(
                (dot) => {

                    const isActive =
                        dot.dataset.section ===
                        currentSection;


                    dot.classList.toggle(
                        "active",
                        isActive
                    );

                }
            );


            const lightSections =
                [
                    "experience",
                    "education",
                    "training"
                ];


            document.body.classList.toggle(
                "light-chapter",
                lightSections.includes(
                    currentSection
                )
            );

        };


    window.addEventListener(
        "scroll",
        updateChapter,
        {
            passive: true
        }
    );


    window.addEventListener(
        "resize",
        updateChapter
    );


    updateChapter();

}


/* =========================================
   READY
========================================= */

console.log(
    "Alice Malouhi website loaded successfully."
);