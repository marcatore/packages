// Run with Node.js and Playwright: node tests/copy.cjs [site URL]
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

async function check(browser) {
  const page = await browser.newPage({ viewport: { width: 360, height: 800 } });
  // Keep the system clipboard untouched.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: {
      async writeText(text) {
        if (window.deny) throw new Error('Permission denied');
        window.copied = text;
      }
    } });
  });
  for (const [prefix, label] of [['', 'Copy'], ['it/', 'Copia'], ['ru/', 'Копировать']]) {
    const base = process.argv[2] || pathToFileURL(__dirname + '/../');
    await page.goto(new URL(prefix + 'index.html', base).href);
    const blocks = page.locator('pre');
    const buttons = page.getByRole('button', { name: label, exact: true });
    const count = await blocks.count();
    assert.ok(count > 0);
    assert.equal(await buttons.count(), count, 'One copy button per block');
    for (let i = 0; i < count; i++) {
      const block = blocks.nth(i);
      const button = buttons.nth(i);
      const text = await block.locator('code').textContent();
      await block.evaluate(el => { el.scrollLeft = el.scrollWidth; });
      const box = await button.boundingBox();
      assert.ok(box.x + box.width <= 360 && box.x > 260);
      const before = await button.screenshot();
      await button.click();
      assert.equal(await page.evaluate(() => window.copied), text);
      assert.equal(await page.locator('[role=status]:visible').count(), 0, 'No success popup');
      await page.mouse.move(0, 0);
      assert.notDeepEqual(await button.screenshot(), before, 'Show a confirmation icon');
    }
    await page.evaluate(() => { window.deny = true; });
    await page.getByRole('button').first().click();
    assert.equal(await page.locator('[role=status]:visible').count(), 1);
    assert.equal(await page.evaluate(() => getSelection().toString()), await blocks.first().textContent());
    console.log(label, count, 'passed');
  }
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try { await check(browser); } finally { await browser.close(); }
})();
