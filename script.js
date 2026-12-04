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
   PACKAGE DATA
========================================================= */

const packageDetails = {

    intro: {
        name: "Intro Session",
        price: 10,
        priceLabel: "10€",
        lessonCount: 1,
        lessonDurationMinutes: 30,
        durationLabel: "30 minutes"
    },

    single: {
        name: "Single Lesson",
        price: 20,
        priceLabel: "20€",
        lessonCount: 1,
        lessonDurationMinutes: 60,
        durationLabel: "1 × 60 minutes"
    },

    progress: {
        name: "Progress Package",
        price: 76,
        priceLabel: "76€",
        lessonCount: 4,
        lessonDurationMinutes: 60,
        durationLabel: "4 × 60 minutes"
    },

    commit: {
        name: "Commit Package",
        price: 144,
        priceLabel: "144€",
        lessonCount: 8,
        lessonDurationMinutes: 60,
        durationLabel: "8 × 60 minutes"
    }

};


/* =========================================================
   PAGE LOAD
========================================================= */

window.addEventListener("DOMContentLoaded", () => {

    requestAnimationFrame(() => {
        document.body.classList.add("page-ready");
    });

    createBookingCalendar();

    handleInitialHash();

    preselectBookingOptions();

    setupBookingSummary();

    setupConfirmationPage();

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

        const position =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerOffset;

        window.scrollTo({
            top: position,
            behavior: "smooth"
        });

    }, 450);

}


/* =========================================================
   FULLSCREEN MENU
========================================================= */

if (menuToggle && menuOverlay) {

    menuToggle.addEventListener("click", () => {

        const menuIsOpen =
            menuOverlay.classList.toggle("open");

        menuToggle.classList.toggle(
            "open",
            menuIsOpen
        );

        document.body.classList.toggle(
            "menu-open",
            menuIsOpen
        );

        menuToggle.setAttribute(
            "aria-expanded",
            String(menuIsOpen)
        );

    });


    const menuLinks =
        menuOverlay.querySelectorAll("a");

    menuLinks.forEach((link) => {

        link.addEventListener("click", () => {
            closeMenu();
        });

    });


    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            menuOverlay.classList.contains("open")
        ) {
            closeMenu();
        }

    });

}


function closeMenu() {

    if (!menuToggle || !menuOverlay) {
        return;
    }

    menuOverlay.classList.remove("open");

    menuToggle.classList.remove("open");

    document.body.classList.remove("menu-open");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

}


/* =========================================================
   REVEAL ON SCROLL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const revealObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin:
                    "0px 0px -40px 0px"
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

const pageLinks =
    document.querySelectorAll(".page-link");


pageLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const href =
            link.getAttribute("href");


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


        if (link.target === "_blank") {
            return;
        }


        event.preventDefault();


        document.body.classList.add(
            "page-leaving"
        );


        setTimeout(() => {

            window.location.href = href;

        }, 420);

    });

});


/* =========================================================
   SAME-PAGE LINKS
========================================================= */

const anchorLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


anchorLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId =
            link.getAttribute("href");


        if (
            !targetId ||
            targetId === "#"
        ) {
            return;
        }


        const target = getHashTarget(targetId);


        if (!target) {
            return;
        }


        event.preventDefault();


        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            100;


        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });

    });

});


/* =========================================================
   ABOUT PAGE ACTIVE CHAPTER
========================================================= */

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

    const updateChapter = () => {

        let currentSection =
            trackedSections[0].getAttribute("id");


        trackedSections.forEach((section) => {

            const rectangle =
                section.getBoundingClientRect();


            if (
                rectangle.top <=
                    window.innerHeight * 0.42 &&
                rectangle.bottom >
                    window.innerHeight * 0.42
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        chapterDots.forEach((dot) => {

            dot.classList.toggle(
                "active",
                dot.dataset.section ===
                    currentSection
            );

        });


        const lightSections = [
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


/* =========================================================
   CREATE BOOKING CALENDAR
========================================================= */

function createBookingCalendar() {

    const bookingCalendar =
        document.getElementById(
            "bookingCalendar"
        );


    if (!bookingCalendar) {
        return;
    }


    bookingCalendar.innerHTML = "";


    const today = new Date();

    const totalDays = 14;


    for (
        let index = 1;
        index <= totalDays;
        index++
    ) {

        const date = new Date(today);


        date.setDate(
            today.getDate() + index
        );


        const value =
            formatDateForValue(date);


        const dayName =
            date.toLocaleDateString(
                "en-GB",
                {
                    weekday: "short"
                }
            );


        const dayNumber =
            date.getDate();


        const month =
            date.toLocaleDateString(
                "en-GB",
                {
                    month: "short"
                }
            );


        const displayDate =
            date.toLocaleDateString(
                "el-GR",
                {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                }
            );


        const label =
            document.createElement(
                "label"
            );


        label.className =
            "calendar-option";


        label.innerHTML = `

            <input
                type="radio"
                name="preferredDate"
                value="${escapeHtml(value)}"
                data-display-date="${escapeHtml(displayDate)}"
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
                    ${escapeHtml(month)}
                </span>

            </span>

        `;


        bookingCalendar.appendChild(
            label
        );

    }

}


/* =========================================================
   DATE FORMAT
========================================================= */

function formatDateForValue(date) {

    const year =
        date.getFullYear();


    const month =
        String(
            date.getMonth() + 1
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


    return `${year}-${month}-${day}`;

}


/* =========================================================
   PRESELECT BOOKING OPTIONS
========================================================= */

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


    /* =====================================================
       LANGUAGE
       Arabic is now the ONLY available lesson language.
    ===================================================== */

    const arabicInput =
        bookingForm.querySelector(
            'input[name="language"][value="Arabic"]'
        );


    if (arabicInput) {
        arabicInput.checked = true;
    }


    /* =====================================================
       PACKAGE FROM URL
       Example:
       booking.html?package=progress
    ===================================================== */

    const packageName =
        params.get("package");


    const allowedPackages = [
        "intro",
        "single",
        "progress",
        "commit"
    ];


    if (
        packageName &&
        allowedPackages.includes(
            packageName.toLowerCase()
        )
    ) {

        const packageValue =
            packageName.toLowerCase();


        const input =
            bookingForm.querySelector(
                `input[name="package"][value="${packageValue}"]`
            );


        if (input) {
            input.checked = true;
        }

    }

}


/* =========================================================
   LIVE BOOKING SUMMARY
========================================================= */

function setupBookingSummary() {

    const form =
        document.getElementById(
            "lessonBookingForm"
        );


    if (!form) {
        return;
    }


    const elements = {

        language:
            document.getElementById(
                "summaryLanguage"
            ),

        package:
            document.getElementById(
                "summaryPackage"
            ),

        price:
            document.getElementById(
                "summaryPrice"
            ),

        duration:
            document.getElementById(
                "summaryDuration"
            ),

        level:
            document.getElementById(
                "summaryLevel"
            ),

        goal:
            document.getElementById(
                "summaryGoal"
            ),

        date:
            document.getElementById(
                "summaryDate"
            ),

        time:
            document.getElementById(
                "summaryTime"
            ),

        student:
            document.getElementById(
                "summaryStudent"
            ),

        email:
            document.getElementById(
                "summaryEmail"
            )

    };


    const update = () => {

        /* LANGUAGE */

        if (elements.language) {
            elements.language.textContent =
                "Arabic";
        }


        /* PACKAGE */

        const packageInput =
            form.querySelector(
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


            if (elements.package) {
                elements.package.textContent =
                    details.name;
            }


            if (elements.price) {
                elements.price.textContent =
                    details.priceLabel;
            }


            if (elements.duration) {
                elements.duration.textContent =
                    details.durationLabel;
            }

        } else {

            if (elements.package) {
                elements.package.textContent =
                    "—";
            }


            if (elements.price) {
                elements.price.textContent =
                    "—";
            }


            if (elements.duration) {
                elements.duration.textContent =
                    "—";
            }

        }


        /* LEVEL */

        const level =
            form.querySelector(
                '[name="level"]'
            );


        if (elements.level) {

            elements.level.textContent =
                level &&
                level.value
                    ? level.value
                    : "—";

        }


        /* GOAL */

        const goal =
            form.querySelector(
                'input[name="goal"]:checked'
            );


        if (elements.goal) {

            elements.goal.textContent =
                goal
                    ? goal.value
                    : "—";

        }


        /* DATE */

        const date =
            form.querySelector(
                'input[name="preferredDate"]:checked'
            );


        if (elements.date) {

            elements.date.textContent =
                date
                    ? date.dataset.displayDate
                    : "—";

        }


        /* TIME */

        const time =
            form.querySelector(
                'input[name="preferredTime"]:checked'
            );


        if (elements.time) {

            elements.time.textContent =
                time
                    ? time.value
                    : "—";

        }


        /* STUDENT NAME */

        const name =
            form.querySelector(
                '[name="name"]'
            );


        if (elements.student) {

            elements.student.textContent =
                name &&
                name.value.trim()
                    ? name.value.trim()
                    : "Your name";

        }


        /* EMAIL */

        const email =
            form.querySelector(
                '[name="email"]'
            );


        if (elements.email) {

            elements.email.textContent =
                email &&
                email.value.trim()
                    ? email.value.trim()
                    : "your@email.com";

        }

    };


    form.addEventListener(
        "change",
        update
    );


    form.addEventListener(
        "input",
        update
    );


    update();

}


/* =========================================================
   GENERATE BOOKING REFERENCE
========================================================= */

function generateBookingReference() {

    const now = new Date();


    const year =
        String(
            now.getFullYear()
        );


    const month =
        String(
            now.getMonth() + 1
        ).padStart(
            2,
            "0"
        );


    const day =
        String(
            now.getDate()
        ).padStart(
            2,
            "0"
        );


    const characters =
        "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";


    const randomValues =
        new Uint32Array(6);


    crypto.getRandomValues(
        randomValues
    );


    let randomPart = "";


    randomValues.forEach((value) => {

        randomPart +=
            characters[
                value %
                characters.length
            ];

    });


    return (
        `AM-${year}${month}${day}-${randomPart}`
    );

}


/* =========================================================
   SUPABASE CONFIGURATION
========================================================= */

function getBookingConfig() {

    const config =
        window.ALICE_BOOKING_CONFIG;


    if (!config) {

        throw new Error(
            "Booking configuration is missing."
        );

    }


    const supabaseUrl =
        String(
            config.supabaseUrl || ""
        )
            .trim()
            .replace(
                /\/+$/,
                ""
            );


    const key =
        String(
            config.supabasePublishableKey || ""
        ).trim();


    const tableName =
        String(
            config.tableName ||
            "bookings"
        ).trim();


    if (
        !supabaseUrl ||
        supabaseUrl.includes(
            "YOUR_PROJECT_REF"
        )
    ) {

        throw new Error(
            "Supabase Project URL has not been configured."
        );

    }


    if (
        !key ||
        key.includes(
            "REPLACE_ME"
        )
    ) {

        throw new Error(
            "Supabase Publishable Key has not been configured."
        );

    }


    /*
        Never allow a Supabase secret key
        inside frontend/browser JavaScript.
    */

    if (
        key.startsWith(
            "sb_secret_"
        )
    ) {

        throw new Error(
            "A Supabase secret key must never be used in the browser."
        );

    }


    return {
        supabaseUrl,
        key,
        tableName
    };

}


/* =========================================================
   INSERT BOOKING INTO SUPABASE
========================================================= */

async function insertBooking(payload) {

    const config =
        getBookingConfig();


    const endpoint =
        `${config.supabaseUrl}/rest/v1/${encodeURIComponent(config.tableName)}`;


    const response =
        await fetch(
            endpoint,
            {
                method: "POST",

                headers: {
                    "apikey":
                        config.key,

                    "Content-Type":
                        "application/json",

                    "Prefer":
                        "return=minimal"
                },

                body:
                    JSON.stringify(
                        payload
                    )
            }
        );


    if (!response.ok) {

        let errorMessage =
            "The booking could not be saved.";


        try {

            const errorBody =
                await response.json();


            if (
                errorBody &&
                errorBody.message
            ) {

                errorMessage =
                    errorBody.message;

            }

        } catch {

            /*
                Keep generic error message.
            */

        }


        const error =
            new Error(
                errorMessage
            );


        error.status =
            response.status;


        throw error;

    }


    return true;

}


/* =========================================================
   SUBMIT BUTTON STATE
========================================================= */

function setBookingLoading(loading) {

    const button =
        document.getElementById(
            "bookingSubmitButton"
        );


    if (!button) {
        return;
    }


    button.disabled = loading;


    button.classList.toggle(
        "loading",
        loading
    );

}


/* =========================================================
   BOOKING FORM
========================================================= */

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
        async (event) => {

            event.preventDefault();


            /* =================================================
               BOT / HONEYPOT
            ================================================= */

            const honeypot =
                lessonBookingForm.querySelector(
                    '[name="website"]'
                );


            if (
                honeypot &&
                honeypot.value.trim()
            ) {
                return;
            }


            /* =================================================
               HTML VALIDATION
            ================================================= */

            if (
                !lessonBookingForm.checkValidity()
            ) {

                lessonBookingForm.reportValidity();


                if (bookingFormStatus) {

                    bookingFormStatus.textContent =
                        "Παρακαλώ συμπλήρωσε όλα τα υποχρεωτικά πεδία.";


                    bookingFormStatus.className =
                        "form-status error";

                }


                return;

            }


            setBookingLoading(true);


            if (bookingFormStatus) {

                bookingFormStatus.textContent =
                    "Καταχώρηση αιτήματος...";


                bookingFormStatus.className =
                    "form-status";

            }


            try {

                const formData =
                    new FormData(
                        lessonBookingForm
                    );


                /* =================================================
                   LANGUAGE
                   IMPORTANT:
                   This website accepts ONLY Arabic lessons.
                ================================================= */

                const language =
                    "Arabic";


                /* =================================================
                   PACKAGE
                ================================================= */

                const packageKey =
                    formData.get(
                        "package"
                    );


                const selectedPackage =
                    packageDetails[
                        packageKey
                    ];


                if (!selectedPackage) {

                    throw new Error(
                        "Invalid lesson package."
                    );

                }


                /* =================================================
                   DATE
                ================================================= */

                const dateInput =
                    lessonBookingForm.querySelector(
                        'input[name="preferredDate"]:checked'
                    );


                const preferredDate =
                    formData.get(
                        "preferredDate"
                    );


                const preferredDateDisplay =
                    dateInput
                        ? dateInput.dataset.displayDate
                        : preferredDate;


                /* =================================================
                   TIME
                ================================================= */

                const preferredTime =
                    formData.get(
                        "preferredTime"
                    );


                /* =================================================
                   STUDENT DATA
                ================================================= */

                const name =
                    String(
                        formData.get(
                            "name"
                        ) || ""
                    ).trim();


                const email =
                    String(
                        formData.get(
                            "email"
                        ) || ""
                    ).trim();


                const phoneRaw =
                    String(
                        formData.get(
                            "phone"
                        ) || ""
                    ).trim();


                const messageRaw =
                    String(
                        formData.get(
                            "message"
                        ) || ""
                    ).trim();


                const privacyAccepted =
                    formData.get(
                        "privacyAccepted"
                    ) === "on";


                if (!privacyAccepted) {

                    throw new Error(
                        "Please accept the privacy notice."
                    );

                }


                /* =================================================
                   BOOKING REFERENCE
                ================================================= */

                let bookingReference =
                    generateBookingReference();


                /* =================================================
                   DATABASE PAYLOAD
                ================================================= */

                const payload = {

                    booking_reference:
                        bookingReference,

                    student_name:
                        name,

                    student_email:
                        email,

                    student_phone:
                        phoneRaw || null,

                    contact_preference:
                        formData.get(
                            "contactPreference"
                        ),

                    /*
                        Arabic is fixed here.
                        French can no longer be submitted.
                    */

                    language:
                        language,

                    package_code:
                        packageKey,

                    package_name:
                        selectedPackage.name,

                    price_eur:
                        selectedPackage.price,

                    lesson_count:
                        selectedPackage.lessonCount,

                    lesson_duration_minutes:
                        selectedPackage.lessonDurationMinutes,

                    level:
                        formData.get(
                            "level"
                        ),

                    goal:
                        formData.get(
                            "goal"
                        ),

                    preferred_date:
                        preferredDate,

                    preferred_time:
                        `${preferredTime}:00`,

                    message:
                        messageRaw || null,

                    privacy_accepted:
                        true,

                    privacy_accepted_at:
                        new Date().toISOString(),

                    status:
                        "pending"

                };


                /* =================================================
                   SAVE TO SUPABASE

                   409 = extremely unlikely duplicate
                   booking reference.

                   If it happens, generate a new reference
                   and retry once.
                ================================================= */

                try {

                    await insertBooking(
                        payload
                    );

                } catch (error) {

                    if (
                        error.status === 409
                    ) {

                        bookingReference =
                            generateBookingReference();


                        payload.booking_reference =
                            bookingReference;


                        await insertBooking(
                            payload
                        );

                    } else {

                        throw error;

                    }

                }


                /* =================================================
                   CONFIRMATION DATA

                   Stored only in this browser session.
                ================================================= */

                const confirmationData = {

                    bookingReference:
                        bookingReference,

                    studentName:
                        name,

                    language:
                        "Arabic",

                    packageName:
                        selectedPackage.name,

                    price:
                        selectedPackage.priceLabel,

                    duration:
                        selectedPackage.durationLabel,

                    level:
                        formData.get(
                            "level"
                        ),

                    goal:
                        formData.get(
                            "goal"
                        ),

                    preferredDate:
                        preferredDateDisplay,

                    preferredTime:
                        preferredTime,

                    status:
                        "pending"

                };


                sessionStorage.setItem(
                    "aliceBookingConfirmation",
                    JSON.stringify(
                        confirmationData
                    )
                );


                /* =================================================
                   SUCCESS
                ================================================= */

                if (bookingFormStatus) {

                    bookingFormStatus.textContent =
                        "Το αίτημα καταχωρήθηκε επιτυχώς.";


                    bookingFormStatus.className =
                        "form-status success";

                }


                document.body.classList.add(
                    "page-leaving"
                );


                setTimeout(() => {

                    window.location.href =
                        "confirmation.html?ref=" +
                        encodeURIComponent(
                            bookingReference
                        );

                }, 450);


            } catch (error) {

                console.error(
                    "Booking submission failed:",
                    error
                );


                if (bookingFormStatus) {

                    bookingFormStatus.textContent =
                        "Δεν ήταν δυνατή η καταχώρηση του αιτήματος. Έλεγξε τη σύνδεση και τις ρυθμίσεις Supabase και δοκίμασε ξανά.";


                    bookingFormStatus.className =
                        "form-status error";

                }


                setBookingLoading(false);

            }

        }
    );

}


/* =========================================================
   CONFIRMATION PAGE
========================================================= */

function setupConfirmationPage() {

    const referenceElement =
        document.getElementById(
            "confirmationReference"
        );


    if (!referenceElement) {
        return;
    }


    const params =
        new URLSearchParams(
            window.location.search
        );


    const referenceFromUrl =
        params.get("ref");


    let confirmationData = null;


    try {

        const storedData =
            sessionStorage.getItem(
                "aliceBookingConfirmation"
            );


        if (storedData) {

            confirmationData =
                JSON.parse(
                    storedData
                );

        }

    } catch (error) {

        console.warn(
            "Could not read confirmation data.",
            error
        );

    }


    const reference =
        confirmationData?.bookingReference ||
        referenceFromUrl ||
        "—";


    referenceElement.textContent =
        reference;


    /*
        If user opened confirmation.html
        manually or sessionStorage no longer exists,
        we can still display the reference from URL.
    */

    if (!confirmationData) {

        setText(
            "confirmationLanguage",
            "Arabic"
        );

        return;

    }


    /* =====================================================
       GREETING
    ===================================================== */

    const greeting =
        document.getElementById(
            "confirmationGreeting"
        );


    if (greeting) {

        greeting.textContent =
            `Ευχαριστούμε, ${confirmationData.studentName}. Το αίτημα για μάθημα Αραβικών καταχωρήθηκε επιτυχώς.`;

    }


    /* =====================================================
       DETAILS
    ===================================================== */

    setText(
        "confirmationLanguage",
        "Arabic"
    );


    setText(
        "confirmationPlan",
        confirmationData.packageName
    );


    setText(
        "confirmationPrice",
        confirmationData.price
    );


    setText(
        "confirmationDuration",
        confirmationData.duration
    );


    setText(
        "confirmationDate",
        confirmationData.preferredDate
    );


    setText(
        "confirmationTime",
        confirmationData.preferredTime
    );

}


/* =========================================================
   SET TEXT HELPER
========================================================= */

function setText(id, value) {

    const element =
        document.getElementById(id);


    if (element) {

        element.textContent =
            value || "—";

    }

}


/* =========================================================
   ESCAPE HTML HELPER
========================================================= */

function escapeHtml(value) {

    return String(value)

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


/* =========================================================
   READY
========================================================= */

console.log(
    "Alice Malouhi Arabic lessons website loaded successfully."
);
function getHashTarget(hash) {
    try {
        return document.getElementById(
            decodeURIComponent(hash.slice(1))
        );
    } catch {
        return null;
    }
}
window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
    document.body.classList.add("page-ready");
});