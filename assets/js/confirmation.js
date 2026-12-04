/* Confirmation page only. */

/* =========================================================
   CONFIRMATION PAGE
========================================================= */

function setupConfirmationPage() {
    const referenceElement = document.getElementById("confirmationReference");

    if (!referenceElement) {
        return;
    }

    const params = new URLSearchParams(window.location.search);

    const referenceFromUrl = params.get("ref");

    let confirmationData = null;

    try {
        const storedData = sessionStorage.getItem("aliceBookingConfirmation");

        if (storedData) {
            confirmationData = JSON.parse(storedData);
        }
    } catch (error) {
        console.warn("Could not read confirmation data.", error);
    }

    const reference = referenceFromUrl;

    if (!reference || !/^AM-\d{8}-[A-Z0-9]{6}$/.test(reference) ||
        confirmationData?.bookingReference !== reference ||
        confirmationData?.status !== "pending") {
        return;
    }

    referenceElement.textContent = reference;

    // This is local receipt data, not an independent database verification.

    /* =====================================================
       GREETING
    ===================================================== */

    const greeting = document.getElementById("confirmationGreeting");

    if (greeting) {
        greeting.textContent = `Ευχαριστούμε, ${confirmationData.studentName}. Το αίτημα για μάθημα Αραβικών καταχωρήθηκε επιτυχώς.`;
    }

    /* =====================================================
       DETAILS
    ===================================================== */

    setText("confirmationLanguage", "Arabic");

    setText("confirmationPlan", confirmationData.packageName);

    setText("confirmationPrice", confirmationData.price);

    setText("confirmationDuration", confirmationData.duration);

    setText("confirmationDate", confirmationData.preferredDate);

    setText("confirmationTime", confirmationData.preferredTime);

    const success = document.getElementById("confirmationSuccess");
    const fallback = document.getElementById("confirmationFallback");
    if (success && fallback) {
        success.hidden = false;
        fallback.hidden = true;
    }
}

/* =========================================================
   SET TEXT HELPER
========================================================= */

function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value || "—";
    }
}

window.addEventListener("DOMContentLoaded", setupConfirmationPage);
