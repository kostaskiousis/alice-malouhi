"""Offline browser smoke tests. All external traffic is intercepted."""
import json
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

BASE = "http://127.0.0.1:8765"
PAGES = ["index", "courses", "pricing", "about", "booking", "confirmation",
         "privacy", "terms", "refund-policy"]
OUT = Path("qa-screenshots")
OUT.mkdir(exist_ok=True)


def check_layout(page, width, name):
    sizes = page.evaluate("""() => {
        const rect = id => {
            const r = document.querySelector(id).getBoundingClientRect();
            return {left:r.left, right:r.right, width:r.width};
        };
        return {width:document.documentElement.clientWidth,
                menu:rect("#menuToggle"), theme:rect("#themeToggle"),
                brand:rect(".brand"), scrollWidth:document.documentElement.scrollWidth};
    }""")
    for item in ("menu", "theme", "brand"):
        assert sizes[item]["width"] > 0, (name, width, item, sizes)
        assert sizes[item]["left"] >= -2 and sizes[item]["right"] <= sizes["width"] + 2, (name, width, item, sizes)
    assert sizes["brand"]["right"] <= sizes["theme"]["left"] + 2, (name, width, "header overlap", sizes)
    assert sizes["theme"]["right"] <= sizes["menu"]["left"] + 2, (name, width, "toggle overlap", sizes)
    assert sizes["scrollWidth"] <= sizes["width"] + 2, (name, width, "horizontal page overflow", sizes)
    for selector in ("#menuToggle", "#themeToggle"):
        bounds = page.locator(selector).bounding_box()
        assert bounds and bounds["width"] >= 44 and bounds["height"] >= 44, (name, width, selector, bounds)
    clipped = page.evaluate("""() => {
        const selectors = 'main .container, main h1, main h2, main .pricing-card, main .booking-workspace, main .booking-summary, main .booking-package-inner, main .calendar-card, main .time-slot > span';
        return [...document.querySelectorAll(selectors)].filter(el => {
            if (!el.getClientRects().length) return false;
            const r = el.getBoundingClientRect();
            return r.width > 0 && (r.left < -2 || r.right > document.documentElement.clientWidth + 2);
        }).map(el => ({tag:el.tagName, cls:el.className})).slice(0, 10);
    }""")
    assert not clipped, (name, width, "content outside viewport", clipped)


def run():
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        errors = []
        posts = []
        def route_request(route):
            request = route.request
            if request.method == "GET" and request.url.startswith(BASE + "/"):
                route.continue_()
            elif request.method == "POST" and "/rest/v1/" in urlparse(request.url).path:
                posts.append(request.post_data_json)
                route.fulfill(status=201, body="", headers={"Access-Control-Allow-Origin": "*"})
            elif request.method == "OPTIONS" and "/rest/v1/" in urlparse(request.url).path:
                route.fulfill(status=204, headers={
                    "Access-Control-Allow-Origin":"*",
                    "Access-Control-Allow-Methods":"POST, OPTIONS",
                    "Access-Control-Allow-Headers":"apikey, content-type, prefer"
                })
            else:
                route.abort()
        for width, height in ((320, 568), (390, 844), (430, 932), (844, 390),
                              (768, 1024), (820, 1180), (1024, 768),
                              (1366, 768), (1440, 900), (1920, 1080),
                              (2560, 1440), (3840, 2160)):
            for mode in ("light", "dark"):
                ctx = browser.new_context(viewport={"width":width,"height":height},
                                          color_scheme=mode, reduced_motion="reduce",
                                          service_workers="block")
                ctx.route("**/*", route_request)
                page = ctx.new_page()
                page.on("pageerror", lambda error: errors.append(str(error)))
                for name in PAGES:
                    response = page.goto(f"{BASE}/{name}.html", wait_until="load")
                    assert response and response.ok, name
                    expect(page.locator("html")).to_have_attribute("data-theme", mode)
                    expect(page.locator("#themeToggle")).to_be_visible()
                    expect(page.locator("main h1:visible")).to_have_count(1)
                    expect(page.locator(".scroll-progress")).to_be_hidden()
                    check_layout(page, width, name)
                    page.screenshot(path=str(OUT / f"{name}-{width}x{height}-{mode}.png"), animations="disabled")
                # Theme persistence and menu focus on each viewport.
                page.goto(f"{BASE}/index.html")
                other = "dark" if mode == "light" else "light"
                page.locator("#themeToggle").click()
                expect(page.locator("html")).to_have_attribute("data-theme", other)
                expect(page.locator("#themeToggle")).to_have_attribute("aria-pressed", str(other == "dark").lower())
                page.goto(f"{BASE}/courses.html")
                expect(page.locator("html")).to_have_attribute("data-theme", other)
                page.reload()
                expect(page.locator("html")).to_have_attribute("data-theme", other)
                page.locator("#menuToggle").click()
                expect(page.locator("#menuToggle")).to_have_attribute("aria-expanded", "true")
                expect(page.locator("#menuOverlay")).to_be_visible()
                assert not page.locator("#menuOverlay").evaluate("(el) => el.inert")
                try:
                    expect(page.locator("#menuOverlay a").first).to_be_focused()
                except AssertionError:
                    print("MENU FOCUS DIAGNOSTICS:", page.evaluate("""() => {
                        const overlay = document.getElementById('menuOverlay');
                        const first = overlay.querySelector('a[href]');
                        const active = document.activeElement;
                        const info = el => ({
                            tag: el.tagName, id: el.id, cls: el.className,
                            inertAncestor: el.closest('[inert]')?.outerHTML.slice(0,200),
                            visibility: getComputedStyle(el).visibility,
                            display: getComputedStyle(el).display,
                            rects: el.getClientRects().length,
                            tabIndex: el.tabIndex
                        });
                        return {overlay:info(overlay), first:info(first), active:info(active),
                                hasFocus:document.hasFocus()};
                    }"""), flush=True)
                    raise
                assert page.locator("main").evaluate("(el) => el.inert")
                page.keyboard.press("Escape")
                expect(page.locator("#menuToggle")).to_be_focused()
                expect(page.locator("#menuToggle")).to_have_attribute("aria-expanded", "false")
                assert not page.locator("main").evaluate("(el) => el.inert")
                ctx.close()
                print(f"PASS: nine pages, {width}px, {mode}, theme persistence and menu")
        ctx = browser.new_context(viewport={"width":1440,"height":900}, reduced_motion="no-preference",
                                  service_workers="block")
        ctx.route("**/*", route_request)
        page = ctx.new_page()
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(f"{BASE}/index.html")
        page.evaluate("window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})")
        page.wait_for_function("""() => {
            const el = document.querySelector('.scroll-progress-fill');
            return el && new DOMMatrix(getComputedStyle(el).transform).a > .95;
        }""")
        page.emulate_media(reduced_motion="reduce")
        page.goto(f"{BASE}/booking.html?package=progress")
        expect(page.locator("#summaryPrice")).to_have_text("76€")
        expect(page.locator("#bookingCalendar input")).to_have_count(14)
        # Fill controls via their labels/DOM, including visually hidden radio inputs.
        def choose(selector):
            control = page.locator(selector).first
            control.evaluate("(el) => el.click()")
            expect(control).to_be_checked()
        choose('input[name="package"][value="commit"]')
        expect(page.locator("#summaryPrice")).to_have_text("144€")
        page.locator("#studentLevel").select_option("Beginner")
        choose('input[name="goal"]')
        choose('input[name="preferredDate"]')
        choose('input[name="preferredTime"][value="09:00"]')
        page.locator("#studentName").fill("QA Student")
        page.locator("#studentEmail").fill("qa@example.invalid")
        choose("#privacyAccepted")
        assert page.locator("#lessonBookingForm").evaluate("(el) => el.checkValidity()")
        page.locator("#bookingSubmitButton").click()
        page.wait_for_url("**/confirmation.html?ref=*")
        expect(page.locator("#confirmationSuccess")).to_be_visible()
        expect(page.locator("#confirmationPrice")).to_have_text("144€")
        assert len(posts) == 1, len(posts)
        assert posts[0]["package_code"] == "commit" and posts[0]["lesson_count"] == 8
        page.goto(f"{BASE}/confirmation.html?ref=AM-20260101-AAAAAA")
        expect(page.locator("#confirmationFallback")).to_be_visible()
        expect(page.locator("#confirmationSuccess")).to_be_hidden()
        ctx.close()
        browser.close()
        assert not errors, errors
        print("PASS: scroll progress, simulated booking and confirmation fallback")


if __name__ == "__main__":
    run()
