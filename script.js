/* =========================================
   ELEMENTS
========================================= */

const menuToggle =
    document.getElementById(
        "menuToggle"
    );

const menuOverlay =
    document.getElementById(
        "menuOverlay"
    );


/* =========================================
   PAGE LOAD
========================================= */

window.addEventListener(
    "DOMContentLoaded",
    () => {

        requestAnimationFrame(
            () => {

                document.body
                    .classList
                    .add(
                        "page-ready"
                    );

            }
        );


        createBookingCalendar();

        handleInitialHash();

        preselectBookingOptions();

        setupBookingSummary();

    }
);


/* =========================================
   INITIAL HASH
========================================= */

function handleInitialHash() {

    if (
        !window.location.hash
    ) {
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
                    top:
                        position,

                    behavior:
                        "smooth"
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
                menuOverlay
                    .classList
                    .toggle(
                        "open"
                    );


            menuToggle
                .classList
                .toggle(
                    "open"
                );


            document.body
                .classList
                .toggle(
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
        menuOverlay
            .querySelectorAll(
                "a"
            );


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
                event.key ===
                    "Escape" &&
                menuOverlay
                    .classList
                    .contains(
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


    menuOverlay
        .classList
        .remove(
            "open"
        );


    menuToggle
        .classList
        .remove(
            "open"
        );


    document.body
        .classList
        .remove(
            "menu-open"
        );


    menuToggle.setAttribute(
        "aria-expanded",
        "false"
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
            (
                entries,
                observer
            ) => {

                entries.forEach(
                    (entry) => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target
                                .classList
                                .add(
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
                threshold:
                    0.12,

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

            element
                .classList
                .add(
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
                    href.startsWith(
                        "#"
                    )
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
                    link.target ===
                    "_blank"
                ) {
                    return;
                }


                event.preventDefault();


                document.body
                    .classList
                    .add(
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
                    .getAttribute(
                        "id"
                    );


            trackedSections.forEach(
                (section) => {

                    const rectangle =
                        section
                            .getBoundingClientRect();


                    if (
                        rectangle.top <=
                            window.innerHeight *
                                0.42 &&
                        rectangle.bottom >
                            window.innerHeight *
                                0.42
                    ) {

                        currentSection =
                            section
                                .getAttribute(
                                    "id"
                                );

                    }

                }
            );


            chapterDots.forEach(
                (dot) => {

                    dot.classList
                        .toggle(
                            "active",
                            dot.dataset
                                .section ===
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


            document.body
                .classList
                .toggle(
                    "light-chapter",
                    lightSections
                        .includes(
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
   PACKAGE DATA
========================================= */

const packageDetails = {

    intro: {
        name:
            "Intro Session",

        price:
            "10€",

        duration:
            "30 minutes"
    },


    single: {
        name:
            "Single Lesson",

        price:
            "20€",

        duration:
            "1 × 60 minutes"
    },


    progress: {
        name:
            "Progress Package",

        price:
            "76€",

        duration:
            "4 × 60 minutes"
    },


    commit: {
        name:
            "Commit Package",

        price:
            "144€",

        duration:
            "8 × 60 minutes"
    }

};


/* =========================================
   CREATE BOOKING CALENDAR
========================================= */

function createBookingCalendar() {

    const bookingCalendar =
        document.getElementById(
            "bookingCalendar"
        );


    if (!bookingCalendar) {
        return;
    }


    bookingCalendar.innerHTML =
        "";


    const totalDays =
        14;


    const today =
        new Date();


    for (
        let index = 1;
        index <= totalDays;
        index++
    ) {

        const date =
            new Date(
                today
            );


        date.setDate(
            today.getDate() +
            index
        );


        const isoDate =
            formatDateForValue(
                date
            );


        const dayName =
            date.toLocaleDateString(
                "en-GB",
                {
                    weekday:
                        "short"
                }
            );


        const dayNumber =
            date.getDate();


        const monthName =
            date.toLocaleDateString(
                "en-GB",
                {
                    month:
                        "short"
                }
            );


        const fullDate =
            date.toLocaleDateString(
                "el-GR",
                {
                    weekday:
                        "long",

                    day:
                        "numeric",

                    month:
                        "long"
                }
            );


        const label =
            document.createElement(
                "label"
            );


        label.className =
            "calendar-option";


        label.innerHTML =
            `
            <input
                type="radio"
                name="preferredDate"
                value="${isoDate}"
                data-display-date="${escapeHtml(fullDate)}"
                required
            >

            <span class="calendar-card">

                <span class="calendar-day">
                    ${escapeHtml(dayName)}
                </span>

                <strong class="calendar-date-number">
                    ${dayNumber}
                </strong>

                <span class="calendar-month">
                    ${escapeHtml(monthName)}
                </span>

            </span>
            `;


        bookingCalendar.appendChild(
            label
        );

    }

}


/* =========================================
   FORMAT DATE
========================================= */

function formatDateForValue(
    date
) {

    const year =
        date.getFullYear();


    const month =
        String(
            date.getMonth() +
            1
        ).padStart(
            2,
            "0"
        );


    const day =
        String(
            date.getDate()
        ).padStart(
            2,
            "0"
        );


    return (
        `${year}-${month}-${day}`
    );

}


/* =========================================
   PRESELECT BOOKING OPTIONS
========================================= */

function preselectBookingOptions() {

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


    /* LANGUAGE */

    const language =
        params.get(
            "language"
        );


    if (language) {

        const normalizedLanguage =
            language
                .toLowerCase();


        let languageValue =
            null;


        if (
            normalizedLanguage ===
            "french"
        ) {

            languageValue =
                "French";

        }


        if (
            normalizedLanguage ===
            "arabic"
        ) {

            languageValue =
                "Arabic";

        }


        if (languageValue) {

            const languageInput =
                bookingForm
                    .querySelector(
                        `input[name="language"][value="${languageValue}"]`
                    );


            if (languageInput) {

                languageInput.checked =
                    true;

            }

        }

    }


    /* PACKAGE */

    const packageName =
        params.get(
            "package"
        );


    const allowedPackages =
        [
            "intro",
            "single",
            "progress",
            "commit"
        ];


    if (
        packageName &&
        allowedPackages.includes(
            packageName
                .toLowerCase()
        )
    ) {

        const packageValue =
            packageName
                .toLowerCase();


        const packageInput =
            bookingForm
                .querySelector(
                    `input[name="package"][value="${packageValue}"]`
                );


        if (packageInput) {

            packageInput.checked =
                true;

        }

    }

}


/* =========================================
   BOOKING SUMMARY
========================================= */

function setupBookingSummary() {

    const bookingForm =
        document.getElementById(
            "lessonBookingForm"
        );


    if (!bookingForm) {
        return;
    }


    const summaryLanguage =
        document.getElementById(
            "summaryLanguage"
        );

    const summaryPackage =
        document.getElementById(
            "summaryPackage"
        );

    const summaryPrice =
        document.getElementById(
            "summaryPrice"
        );

    const summaryDuration =
        document.getElementById(
            "summaryDuration"
        );

    const summaryLevel =
        document.getElementById(
            "summaryLevel"
        );

    const summaryGoal =
        document.getElementById(
            "summaryGoal"
        );

    const summaryDate =
        document.getElementById(
            "summaryDate"
        );

    const summaryTime =
        document.getElementById(
            "summaryTime"
        );

    const summaryStudent =
        document.getElementById(
            "summaryStudent"
        );

    const summaryEmail =
        document.getElementById(
            "summaryEmail"
        );


    const updateSummary =
        () => {

            /* LANGUAGE */

            const languageInput =
                bookingForm
                    .querySelector(
                        'input[name="language"]:checked'
                    );


            if (
                summaryLanguage
            ) {

                summaryLanguage
                    .textContent =
                    languageInput
                        ? languageInput.value
                        : "—";

            }


            /* PACKAGE */

            const packageInput =
                bookingForm
                    .querySelector(
                        'input[name="package"]:checked'
                    );


            if (
                packageInput &&
                packageDetails[
                    packageInput.value
                ]
            ) {

                const details =
                    packageDetails[
                        packageInput.value
                    ];


                if (
                    summaryPackage
                ) {

                    summaryPackage
                        .textContent =
                        details.name;

                }


                if (
                    summaryPrice
                ) {

                    summaryPrice
                        .textContent =
                        details.price;

                }


                if (
                    summaryDuration
                ) {

                    summaryDuration
                        .textContent =
                        details.duration;

                }

            } else {

                if (
                    summaryPackage
                ) {

                    summaryPackage
                        .textContent =
                        "—";

                }


                if (
                    summaryPrice
                ) {

                    summaryPrice
                        .textContent =
                        "—";

                }


                if (
                    summaryDuration
                ) {

                    summaryDuration
                        .textContent =
                        "—";

                }

            }


            /* LEVEL */

            const levelSelect =
                bookingForm
                    .querySelector(
                        '[name="level"]'
                    );


            if (
                summaryLevel
            ) {

                summaryLevel
                    .textContent =
                    levelSelect &&
                    levelSelect.value
                        ? levelSelect.value
                        : "—";

            }


            /* GOAL */

            const goalInput =
                bookingForm
                    .querySelector(
                        'input[name="goal"]:checked'
                    );


            if (
                summaryGoal
            ) {

                summaryGoal
                    .textContent =
                    goalInput
                        ? goalInput.value
                        : "—";

            }


            /* DATE */

            const dateInput =
                bookingForm
                    .querySelector(
                        'input[name="preferredDate"]:checked'
                    );


            if (
                summaryDate
            ) {

                summaryDate
                    .textContent =
                    dateInput
                        ? dateInput
                            .dataset
                            .displayDate
                        : "—";

            }


            /* TIME */

            const timeInput =
                bookingForm
                    .querySelector(
                        'input[name="preferredTime"]:checked'
                    );


            if (
                summaryTime
            ) {

                summaryTime
                    .textContent =
                    timeInput
                        ? timeInput.value
                        : "—";

            }


            /* STUDENT */

            const nameInput =
                bookingForm
                    .querySelector(
                        '[name="name"]'
                    );


            const emailInput =
                bookingForm
                    .querySelector(
                        '[name="email"]'
                    );


            if (
                summaryStudent
            ) {

                summaryStudent
                    .textContent =
                    nameInput &&
                    nameInput.value.trim()
                        ? nameInput
                            .value
                            .trim()
                        : "Your name";

            }


            if (
                summaryEmail
            ) {

                summaryEmail
                    .textContent =
                    emailInput &&
                    emailInput.value.trim()
                        ? emailInput
                            .value
                            .trim()
                        : "your@email.com";

            }

        };


    bookingForm.addEventListener(
        "change",
        updateSummary
    );


    bookingForm.addEventListener(
        "input",
        updateSummary
    );


    updateSummary();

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


if (
    lessonBookingForm
) {

    lessonBookingForm
        .addEventListener(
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
                            "Παρακαλώ συμπλήρωσε όλα τα υποχρεωτικά πεδία πριν στείλεις το αίτημα.";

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


                const packageKey =
                    formData.get(
                        "package"
                    ) || "-";


                const selectedPackage =
                    packageDetails[
                        packageKey
                    ] || {
                        name:
                            packageKey,

                        price:
                            "-",

                        duration:
                            "-"
                    };


                const level =
                    formData.get(
                        "level"
                    ) || "-";


                const goal =
                    formData.get(
                        "goal"
                    ) || "-";


                const preferredDate =
                    formData.get(
                        "preferredDate"
                    ) || "-";


                const preferredDateInput =
                    lessonBookingForm
                        .querySelector(
                            'input[name="preferredDate"]:checked'
                        );


                const preferredDateDisplay =
                    preferredDateInput
                        ? preferredDateInput
                            .dataset
                            .displayDate
                        : preferredDate;


                const preferredTime =
                    formData.get(
                        "preferredTime"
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


                const contactPreference =
                    formData.get(
                        "contactPreference"
                    ) || "-";


                const message =
                    formData.get(
                        "message"
                    ) || "-";


                const subject =
                    `Lesson Request - ${language} - ${selectedPackage.name} - ${name}`;


                const body =
`Hello Alice,

I would like to request an online ${language} lesson.

STUDENT DETAILS
----------------------------
Name: ${name}
Email: ${email}
Phone: ${phone}
Preferred contact method: ${contactPreference}

LESSON
----------------------------
Language: ${language}
Plan: ${selectedPackage.name}
Price: ${selectedPackage.price}
Duration: ${selectedPackage.duration}

Current level: ${level}
Main goal: ${goal}

PREFERRED SCHEDULE
----------------------------
Preferred date: ${preferredDateDisplay}
Preferred time: ${preferredTime}

Please note that the date and time are a preference and require confirmation.

MESSAGE
----------------------------
${message}

Sent from Alice Malouhi website.`;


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
   ESCAPE HTML
========================================= */

function escapeHtml(
    value
) {

    return String(
        value
    )
        .replaceAll(
            "&",
            "&amp;"
        )
        .replaceAll(
            "<",
            "&lt;"
        )
        .replaceAll(
            ">",
            "&gt;"
        )
        .replaceAll(
            '"',
            "&quot;"
        )
        .replaceAll(
            "'",
            "&#039;"
        );

}


/* =========================================
   READY
========================================= */

console.log(
    "Alice Malouhi language website loaded successfully."
);