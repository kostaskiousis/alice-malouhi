/* =========================================
   ELEMENTS
========================================= */

const menuToggle =
    document.getElementById("menuToggle");

const menuOverlay =
    document.getElementById("menuOverlay");

const pageTransition =
    document.getElementById("pageTransition");


/* =========================================
   PAGE LOAD TRANSITION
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
   SCROLL REVEAL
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
   PAGE LINK TRANSITION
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
   ACTIVE CHAPTER INDICATOR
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
   SMOOTH SAME PAGE ANCHORS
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
                    90;


                const targetPosition =
                    target.getBoundingClientRect()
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
   READY
========================================= */

console.log(
    "Alice Malouhi portfolio loaded."
);