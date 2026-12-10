// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- Playwright CLI expression.
async (page) => {
  const origin = new URL("/", page.url()).href;
  const results = [];
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1000 });
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    for (const img of await page.locator("main img, footer img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((el) => el.decode());
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))));
    await page.screenshot({ path: `output/playwright/redesign-hero-${width}.png` });
    await page.screenshot({ path: `output/playwright/redesign-home-${width}.png`, fullPage: true });
    results.push(await page.evaluate(() => ({ width: innerWidth, client: document.documentElement.clientWidth, content: document.documentElement.scrollWidth })));
  }
  return results;
}
