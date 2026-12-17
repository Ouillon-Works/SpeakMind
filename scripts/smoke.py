"""Local integration check after `npm run build`. Requires Python Playwright + Microsoft Edge.
No account, real microphone, API credentials or external server are used.
Use --pages after `npm run build:pages` to verify project subpath hosting.
Run with --screenshots to refresh README images or --preview-guide for local onboarding previews.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import sys

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / 'docs' / 'images'
PREVIEWS = ROOT / '.preview' / 'intro'


class Static(SimpleHTTPRequestHandler):
    def do_GET(self):
        if '--pages' in sys.argv:
            if not self.path.startswith('/SpeakMind/'):
                return self.send_error(404)
            self.path = self.path[len('/SpeakMind'):]
        return super().do_GET()

    def log_message(self, *args):
        pass


def smoke(playwright, base):
    errors = []
    browser = playwright.chromium.launch(channel='msedge', args=[
        '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream',
    ])
    ctx = browser.new_context(viewport={'width': 1440, 'height': 960}, locale='zh-CN')
    page = ctx.new_page()
    page.set_default_timeout(6000)
    page.on('pageerror', lambda err: errors.append(str(err)))
    page.on('request', lambda req: errors.append('external request') if
            req.url.startswith(('http:', 'https:')) and not req.url.startswith(base) else None)

    def shot(name, full=False):
        if '--screenshots' in sys.argv:
            IMAGES.mkdir(exist_ok=True, parents=True)
            page.screenshot(path=IMAGES / f'{name}.png', full_page=full, animations='disabled')

    def preview(name):
        if '--preview-guide' in sys.argv:
            PREVIEWS.mkdir(exist_ok=True, parents=True)
            page.screenshot(path=PREVIEWS / f'{name}.png', full_page=True, animations='disabled')

    def route(hash_name, selector):
        page.goto(base + '#/' + hash_name)
        page.wait_for_selector(selector)

    def button(name):
        page.get_by_role('button', name=name, exact=True).click()

    def action(name):
        page.click(f'[data-session-action="{name}"]')

    def no_overflow():
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), page.url

    page.goto(base)
    page.wait_for_selector('#skip')
    if (ROOT / 'dist/sw.js').exists():
        # Wait for the real worker state, not just a pending registration promise.
        scope = page.evaluate("""() => Promise.race([
            navigator.serviceWorker.ready.then(async registration => {
                const worker = registration.active;
                if (worker.state !== 'activated') {
                    await new Promise(resolve => worker.addEventListener('statechange', () => {
                        if (worker.state === 'activated') resolve();
                    }));
                }
                return registration.scope;
            }),
            new Promise((_, reject) => setTimeout(() => reject(Error('Worker not active')), 20000)),
        ])""")
        assert scope == base
    if '--pages' in sys.argv:
        assert page.locator('link[rel=manifest]').evaluate('e => e.href') == base + 'manifest.webmanifest'
        manifest = json.loads((ROOT / 'dist/manifest.webmanifest').read_text(encoding='utf-8'))
        assert manifest['start_url'] in ('./', '/SpeakMind/')
        assert manifest['scope'] in ('./', '/SpeakMind/')
        assert all(icon['src'].startswith(('icons/', './icons/', '/SpeakMind/icons/')) for icon in manifest['icons'])
    assert '好好生活' in page.inner_text('h1') and 'Ouillon Works' in page.inner_text('main')
    for width in (320, 390, 768, 1024, 1440):
        page.set_viewport_size({'width': width, 'height': 850})
        no_overflow()
        assert page.locator('#show-guide').bounding_box()['y'] < 800
        assert page.locator('h1 span').evaluate('el => el.getClientRects().length === 1'), width
        preview(f'vision-{width}')
    page.click('#show-guide')
    assert '5 分钟' in page.inner_text('.guide-steps')
    assert '3 分钟' in page.inner_text('.guide-steps')
    assert '4 分钟' in page.inner_text('.guide-steps')
    for width in (320, 390, 768, 1024, 1440):
        page.set_viewport_size({'width': width, 'height': 850})
        no_overflow()
        preview(f'guide-{width}')
    for who, text in [('research', '验证'), ('work', '建议'), ('general', '绿纸')]:
        page.click(f'[data-listener={who}]')
        assert text in page.inner_text('#example')
        assert page.locator('[data-listener][aria-pressed=true]').count() == 1
    assert page.evaluate('localStorage.getItem("sm.prefs")') is None
    page.click('#back-vision')
    page.click('#show-guide')
    page.click('#setup')
    shot('setup')
    page.click('[data-space=logic]')
    page.click('#back-guide')
    page.click('#setup')
    assert page.get_attribute('[data-space=logic]', 'aria-pressed') == 'false'
    page.click('#next')
    page.select_option('#role', label='硕士研究生')
    page.click('[data-area="心理学"]')
    page.click('#next')
    page.wait_for_selector('.daily')
    assert page.locator('.space-card').count() == 5
    assert '心理学' in page.inner_text('.eyebrow')
    previous_prefs = page.evaluate('localStorage.getItem("sm.prefs")')
    page.reload()
    page.wait_for_selector('.daily')
    route('settings', '#prefs')
    page.click('a[href="#/guide"]')
    page.click('#show-guide')
    page.click('#setup')
    page.wait_for_selector('#prefs')
    assert previous_prefs == page.evaluate('localStorage.getItem("sm.prefs")')
    page.click('[data-space=logic]')
    page.click('[data-area="心理学"]')
    page.click('#save-prefs')
    page.wait_for_selector('.daily')
    page.wait_for_selector('#toast', state='hidden')
    assert page.locator('.space-card').count() == 6
    page.wait_for_function("document.querySelector('.brand img')?.naturalWidth > 0")
    shot('home')
    page.set_viewport_size({'width': 390, 'height': 850})
    shot('mobile', True)
    page.set_viewport_size({'width': 1440, 'height': 960})
    if (ROOT / 'dist/sw.js').exists():
        page.reload()
        page.wait_for_selector('.daily')
        assert page.evaluate('Boolean(navigator.serviceWorker.controller)')
        ctx.set_offline(True)
        page.reload()
        page.wait_for_selector('.daily')
        print('PASS: cached app reloaded offline')
    first = page.inner_text('.daily h2')
    page.click('#shuffle')
    assert page.inner_text('.daily h2') != first
    page.click('[data-favorite]')
    route('saved', '.entry')
    assert page.locator('.entry').count() == 1
    route('library', '#search')
    assert page.locator('.entry').count() == 135
    shot('library')
    page.select_option('#category', 'labmeeting')
    assert page.locator('.entry').count() == 10
    page.select_option('#category', '')
    page.fill('#search', 'metacognition')
    page.click('[data-entry=psy-metacognition]')
    page.click('dialog a')
    page.wait_for_selector('#frame')
    assert page.input_value('#frame') == 'weekly'
    assert page.input_value('#space') == 'research'
    page.click('#start')
    page.wait_for_selector('.sm-session__learn-grid')
    no_overflow()
    shot('session', True)
    action('next')
    notes = '组会：先讲自己没理解的地方，再举例。'
    page.fill('[data-session-field=notes]', notes)
    action('exit')
    page.click('#resume')
    assert page.input_value('[data-session-field=notes]') == notes
    action('next')
    action('start-mic')
    page.wait_for_selector('[data-session-action=end-record]')
    page.wait_for_function('document.querySelector("[data-session-clock]").textContent !== "04:00"')
    action('toggle-timer')
    action('toggle-timer')
    action('end-record')
    text = '我发现自己有时把熟悉当成了理解。比如，我能复述论文的结论，却解释不了作者为什么选这个对照组。下次读完方法，我会先合上论文，画出实验设计，再回去找漏掉的条件。'
    page.fill('[data-session-field=transcript]', text)
    action('submit')
    page.wait_for_selector('.sm-coach audio')
    assert page.locator('.sm-coach textarea').first.input_value() == text
    for field, value in zip(page.locator('.sm-coach select').all(), ['4', '3', '4']):
        field.select_option(value)
    page.locator('.sm-coach textarea').last.fill('保留对照组的例子。下一轮先说判断，再讲阅读过程。')
    page.evaluate('document.activeElement.blur();window.scrollTo(0,0)')
    no_overflow()
    shot('review', True)
    button('保存本次复盘')
    button('再练一次')
    action('use-text')
    page.fill('[data-session-field=transcript]', '复述结论不等于理解方法。比如，我要能解释对照组排除了什么因素。')
    action('submit')
    button('保存本次复盘')
    page.get_by_role('button', name='已保存', exact=True).wait_for()
    button('返回首页')
    route('history', '[data-record]')
    assert page.locator('[data-record]').count() == 2
    page.locator('[data-record]').first.click()
    page.wait_for_selector('.compare audio')
    assert page.locator('.summary').count() == 2
    assert text in page.inner_text('dialog')
    page.locator('dialog audio').evaluate('(player) => player.play().then(() => player.pause())')
    page.click('[data-close]')
    print('PASS: onboarding, personalization, library, resume, simulated mic, replay and comparison')
    route('templates', '.framework')
    assert page.locator('.framework').count() == 9
    route('practice?space=custom', '#topic')
    page.fill('#topic', '如何安排一次汇报？')
    page.click('#start')
    action('next')
    action('next')
    page.evaluate('() => { navigator.mediaDevices.getUserMedia = async () => {throw new DOMException("denied", "NotAllowedError")}; }')
    action('start-mic')
    page.wait_for_selector('[data-session-field=transcript]')
    assert '文字练习' in page.inner_text('.sm-session__notice')
    action('exit')
    page.wait_for_selector('.daily')
    for width in (1280, 1024, 768, 390, 360):
        page.set_viewport_size({'width': width, 'height': 850})
        for path, selector in [('', '.daily'), ('practice', '#customize'), ('settings', '#prefs'),
                               ('templates', '.framework'), ('history', '.metrics'), ('library', '#results')]:
            route(path, selector)
            no_overflow()
    # Skipping the tour is also a valid first run; no settings are required.
    fresh = browser.new_page(viewport={'width': 360, 'height': 740})
    fresh.set_default_timeout(6000)
    fresh.goto(base)
    fresh.click('#skip')
    fresh.wait_for_selector('.daily')
    fresh.reload()
    fresh.wait_for_selector('.daily')
    fresh.close()
    # Block just the main bundle: the intro must still work and explain how to retry.
    slow = browser.new_page(service_workers='block')
    slow.set_default_timeout(6000)
    slow.route('**/assets/main-*.js', lambda route: route.abort())
    slow.goto(base)
    slow.click('#show-guide')
    slow.click('[data-listener=work]')
    assert '建议' in slow.inner_text('#example')
    slow.click('#setup')
    slow.get_by_text('训练内容没能加载', exact=False).wait_for()
    slow.unroute('**/assets/main-*.js')
    slow.click('#loading a')
    slow.click('#skip')
    slow.wait_for_selector('.daily')
    slow.close()
    print('PASS: vision, interactive guide, skip, replay, partial download and retry')
    assert not errors, errors
    browser.close()
    print('PASS: permission refusal fallback, no external requests, layouts 360 to 1280 px')


if __name__ == '__main__':
    assert (ROOT / 'dist/index.html').exists(), 'Run npm run build first'
    path = '/SpeakMind/' if '--pages' in sys.argv else '/'
    if path != '/':
        for ref in ('/icons/', '/assets/', '/registerSW.js', '/manifest.webmanifest'):
            assert f'"{path}{ref[1:]}' in (ROOT / 'dist/index.html').read_text(encoding='utf-8'), ref
    handler = partial(Static, directory=str(ROOT / 'dist'))
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as httpd, sync_playwright() as pw:
        Thread(target=httpd.serve_forever, daemon=True).start()
        try:
            smoke(pw, f'http://127.0.0.1:{httpd.server_port}{path}')
        finally:
            httpd.shutdown()
