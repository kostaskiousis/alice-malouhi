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


        handleInitialHash();

        preselectBookingLanguage();

    }
);


/* =========================================
   INITIAL HASH
========================================= */

function handleInitialHash() {

    if (!window.location.hash) {
        return;
    }


    const target =
        document.querySelector(
            window.location.hash
        );


    if (!target) {
        return;
    }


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


/* =========================================
   MENU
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

                    closeMenu();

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

                closeMenu();

            }

        }
    );

}


function closeMenu() {

    if (
        !menuToggle ||
        !menuOverlay
    ) {

        return;

    }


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


/* =========================================
   REVEAL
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
   CROSS PAGE LINKS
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
   SAME PAGE LINKS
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
                        top: targetPosition,
                        behavior: "smooth"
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
                        section
                            .getBoundingClientRect();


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

                    dot.classList.toggle(
                        "active",
                        dot.dataset.section ===
                            currentSection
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
   BOOKING PRESELECT LANGUAGE
========================================= */

function preselectBookingLanguage() {

    const bookingForm =
        document.getElementById(
            "lessonBookingForm"
        );


    if (!bookingForm) {
        return;
    }


    const params =
        new URLSearchParams(
            window.location.search
        );


    const language =
        params.get("language");


    if (!language) {
        return;
    }


    const normalizedLanguage =
        language.toLowerCase();


    let valueToSelect =
        null;


    if (
        normalizedLanguage ===
        "french"
    ) {

        valueToSelect =
            "French";

    }


    if (
        normalizedLanguage ===
        "arabic"
    ) {

        valueToSelect =
            "Arabic";

    }


    if (!valueToSelect) {
        return;
    }


    const languageInput =
        bookingForm.querySelector(
            `input[name="language"][value="${valueToSelect}"]`
        );


    if (languageInput) {

        languageInput.checked =
            true;

    }

}


/* =========================================
   BOOKING FORM
========================================= */

const lessonBookingForm =
    document.getElementById(
        "lessonBookingForm"
    );

const bookingFormStatus =
    document.getElementById(
        "bookingFormStatus"
    );


if (lessonBookingForm) {

    lessonBookingForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            if (
                !lessonBookingForm
                    .checkValidity()
            ) {

                lessonBookingForm
                    .reportValidity();


                if (
                    bookingFormStatus
                ) {

                    bookingFormStatus
                        .textContent =
                        "Παρακαλώ συμπλήρωσε τα υποχρεωτικά πεδία.";

                }


                return;

            }


            const formData =
                new FormData(
                    lessonBookingForm
                );


            const language =
                formData.get(
                    "language"
                ) || "-";


            const level =
                formData.get(
                    "level"
                ) || "-";


            const goal =
                formData.get(
                    "goal"
                ) || "-";


            const name =
                formData.get(
                    "name"
                ) || "-";


            const email =
                formData.get(
                    "email"
                ) || "-";


            const phone =
                formData.get(
                    "phone"
                ) || "-";


            const availability =
                formData.get(
                    "availability"
                ) || "-";


            const message =
                formData.get(
                    "message"
                ) || "-";


            const subject =
                `Lesson Request - ${language} - ${name}`;


            const body =
`Hello Alice,

I would like to ask about online ${language} lessons.

STUDENT DETAILS
----------------------------
Name: ${name}
Email: ${email}
Phone: ${phone}

LESSON DETAILS
----------------------------
Language: ${language}
Current level: ${level}
Main goal: ${goal}
Preferred availability: ${availability}

MESSAGE
----------------------------
${message}

Sent from alice-malouhi website.`;


            const mailtoUrl =
                "mailto:malouhialice@gmail.com" +
                "?subject=" +
                encodeURIComponent(
                    subject
                ) +
                "&body=" +
                encodeURIComponent(
                    body
                );


            if (
                bookingFormStatus
            ) {

                bookingFormStatus
                    .textContent =
                    "Το αίτημά σου είναι έτοιμο. Ανοίγω την εφαρμογή email...";

            }


            window.location.href =
                mailtoUrl;

        }
    );

}


/* =========================================
   READY
========================================= */

console.log(
    "Alice Malouhi language website loaded."
);