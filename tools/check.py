"""Run after node src/build.mjs --dist with Playwright and Chromium installed."""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1] / "dist"
pages = {"de": "index.html", "bg": "bg.html", "en": "en.html"}
chapters = ["about", "politics", "donau", "career", "contact"]


def check(page, base):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("requestfailed", lambda request: errors.append(request.url))
    for language, file in pages.items():
        page.goto(base + file)
        page.evaluate("document.fonts.ready")
        assert page.locator("html").get_attribute("lang") == language
        assert page.locator("h1").inner_text().startswith(
            "Даниел Димов" if language == "bg" else "Daniel Dimov")
        for width in [320, 360, 390, 430, 650, 651, 768, 850, 851, 1024, 1440, 1920, 2560]:
            page.set_viewport_size({"width": width, "height": 844})
            assert page.evaluate("document.documentElement.scrollWidth") == width, (file, width)
        for width in [390, 1440]:
            page.set_viewport_size({"width": width, "height": 844})
            for chapter in chapters:
                if width < 850:
                    page.locator("summary").click()
                page.locator(f'header a[href="#{chapter}"]:visible').click()
                assert page.url.endswith("#" + chapter)
                page.wait_for_function(
                    "id => document.querySelector('header').dataset.chapter === '#' + id", arg=chapter)
                assert page.locator("#" + chapter).bounding_box()["y"] >= (
                    page.locator(".bar").bounding_box()["height"] - 1)
            page.locator(".brand").click()
            page.locator(".primary").click()
            page.locator("#language button").press("ArrowDown")
            page.keyboard.press("Escape")
            assert not page.locator("#language-links").is_visible()
            page.locator(".brand").click()
        page.evaluate("Promise.all(Array.from(document.images).map(im => im.decode()))")
        page.locator(".chapters a").nth(2).click()
        page.locator("#language button").click()
        dest = "bg" if language != "bg" else "en"
        page.locator(f'#language-links [lang="{dest}"]').click()
        page.wait_for_url("**/" + pages[dest] + "#donau")
        assert page.locator("html").get_attribute("lang") == dest
    assert not errors, errors


if __name__ == "__main__":
    from shutil import which
    handler = partial(SimpleHTTPRequestHandler, directory=str(root))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=which("chromium"))
        tab = browser.new_page(reduced_motion="reduce")
        tab.set_default_timeout(5000)
        check(tab, f"http://127.0.0.1:{server.server_port}/")
        server.shutdown()
        browser.close()
        print("OK · DE / BG / EN")
