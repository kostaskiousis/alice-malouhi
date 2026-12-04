/* Apply theme before the stylesheet renders, without blocking on external services. */
(() => {
    const key = "alice-theme";
    const root = document.documentElement;
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const valid = value => value === "light" || value === "dark";
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let motionTimer;
    let unsavedPreference = false;
    let preference = null;
    try {
        const saved = localStorage.getItem(key);
        preference = valid(saved) ? saved : null;
    } catch {
        // Storage may be unavailable; the current page can still change theme.
    }
    function apply() {
        const mode = preference || (system.matches ? "dark" : "light");
        root.dataset.theme = mode;
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.content = mode === "dark" ? "#202928" : "#f5eee5";
        const button = document.getElementById("themeToggle");
        if (button) button.setAttribute("aria-pressed", String(mode === "dark"));
    }
    apply();
    document.addEventListener("DOMContentLoaded", () => {
        const button = document.getElementById("themeToggle");
        if (!button) return;
        apply();
        button.hidden = false;
        button.addEventListener("click", () => {
            if (!motion.matches) {
                root.classList.add("theme-changing");
                window.clearTimeout(motionTimer);
                motionTimer = window.setTimeout(() => root.classList.remove("theme-changing"), 380);
            }
            preference = root.dataset.theme === "dark" ? "light" : "dark";
            try {
                localStorage.setItem(key, preference);
                unsavedPreference = false;
            } catch { unsavedPreference = true; }
            apply();
        });
    });
    system.addEventListener("change", () => { if (!preference) apply(); });
    window.addEventListener("storage", event => {
        if (event.key === key || event.key === null) {
            unsavedPreference = false;
            preference = valid(event.newValue) ? event.newValue : null;
            apply();
        }
    });
    window.addEventListener("pageshow", () => {
        try {
            const saved = localStorage.getItem(key);
            if (!unsavedPreference) preference = valid(saved) ? saved : null;
        } catch { /* retain current preference */ }
        apply();
    });
})();
