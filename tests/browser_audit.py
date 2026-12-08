from playwright.sync_api import sync_playwright, expect
from pathlib import Path
import http.server, threading

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(Path(__file__).resolve().parents[1]), **kwargs)

server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"
with sync_playwright() as p:
    browser = p.chromium.launch()
    for width, height in [(1440,900),(390,844),(320,700),(844,390),(1920,1080),(768,1024)]:
        page = browser.new_page(viewport={"width":width,"height":height}, reduced_motion="reduce")
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(url)
        expect(page).to_have_title("Feza Cheng / Between Worlds")
        expect(page.locator(".case")).to_have_count(5)
        expect(page.locator("#hero-title")).to_contain_text("FEZA")
        page.locator("#fold").focus()
        page.keyboard.press("End")
        expect(page.locator("#fold-value")).to_have_text("55°")
        assert page.locator("#installation").evaluate("(e) => e.style.getPropertyValue('--fold')") == "55deg"
        page.keyboard.press("Home")
        expect(page.locator("#fold-value")).to_have_text("0°")
        page.keyboard.press("ArrowRight")
        expect(page.locator("#fold-value")).to_have_text("1°")
        page.locator("#fold").fill("30")
        expect(page.locator("#fold-value")).to_have_text("30°")
        expect(page.locator("#comparison")).to_have_attribute("data-view","pair")
        for note, version in [("floor","ab"),("map","1a"),("guide","1b")]:
            page.locator(f'button[data-note="{note}"]').click()
            expect(page.locator(f'button[data-version="{version}"]')).to_have_attribute("aria-pressed","true")
            expect(page.locator("#comparison")).to_have_attribute("data-note",note)
        page.locator("#view-toggle").click()
        expect(page.locator("#comparison")).to_have_attribute("data-view","overlay")
        page.locator("#split").focus()
        page.keyboard.press("End")
        expect(page.locator("#split")).to_have_value("100")
        page.keyboard.press("Home")
        expect(page.locator("#split")).to_have_value("0")
        page.locator("#reset-split").click()
        expect(page.locator("#split")).to_have_value("49")
        page.locator("#lang").click()
        expect(page.locator("html")).to_have_attribute("lang","zh-Hant")
        expect(page.locator("#fold-value")).to_have_text("30°")
        expect(page.locator("#split")).to_have_value("49")
        expect(page.locator("#comparison")).to_have_attribute("data-view","overlay")
        page.locator("#lang").click()
        page.locator("#view-toggle").click()
        for case in page.locator(".case-toggle").all():
            case.click()
            expect(case).to_have_attribute("aria-expanded","true")
        expect(page.locator("#case-count")).to_contain_text("05 / 05")
        page.locator("#case-space .flow button").nth(2).click()
        expect(page.locator("#case-space .flow button").nth(2)).to_have_attribute("aria-pressed","true")
        expect(page.locator("#case-space .flow-info")).to_contain_text("Exhibitor uploads")
        page.locator('[data-search="empty"]').click()
        page.locator("#duck-alternate").click()
        expect(page.locator("#duck-result")).to_contain_text("Datong")
        page.locator("#duck-alternate").click()
        expect(page.locator("#duck-result")).to_contain_text("Zhongshan")
        for _ in range(8):
            page.locator("#stamp-add").click()
        expect(page.locator("#stamps span")).to_have_count(8)
        page.locator("#stamp-undo").click()
        expect(page.locator("#stamps span")).to_have_count(7)
        page.locator("#stamp-clear").click()
        expect(page.locator("#stamps span")).to_have_count(0)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
        for im in page.locator("img").all():
            im.scroll_into_view_if_needed()
            expect(im).to_be_visible()
            assert im.evaluate("(e) => e.complete && e.naturalWidth > 0"), im.get_attribute("src")
        assert not errors, errors
        page.evaluate("window.scrollTo(0,0)")
        page.screenshot(path=f"artifacts/between-worlds-{width}x{height}.png",full_page=True)
        page.screenshot(path=f"artifacts/hero-{width}x{height}.png")
        page.close()
    page = browser.new_page(viewport={"width":1440,"height":900}, reduced_motion="no-preference")
    page.goto(url)
    stage = page.locator("#stage").bounding_box()
    x, y = stage["x"] + stage["width"]*.5, stage["y"] + stage["height"]*.5
    page.mouse.move(x,y)
    page.mouse.down()
    page.mouse.move(x+stage["width"]*.2,y,steps=10)
    assert int(page.locator("#fold").input_value()) > 30
    page.mouse.move(x-stage["width"]*.15,y,steps=12)
    assert int(page.locator("#fold").input_value()) < 30
    page.mouse.up()
    expect(page.locator("#stage")).not_to_have_class("stage is-dragging")
    angle = page.locator("#fold").input_value()
    page.set_viewport_size({"width":390,"height":844})
    expect(page.locator("#fold")).to_have_value(angle)
    page.locator("#lang").click()
    expect(page.locator("#fold")).to_have_value(angle)
    page.close()
    browser.close()
server.shutdown()
print("Between Worlds deployment smoke tests passed.")
