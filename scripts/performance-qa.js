/* Local lab measurements, not field Core Web Vitals. Run via Playwright CLI. */
// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- Playwright CLI evaluates this expression.
async (page) => {
  const origin = new URL("/", page.url()).href;
  const session = await page.context().newCDPSession(page);
  await session.send("Network.enable");
  await session.send("Network.setCacheDisabled", { cacheDisabled: true });
  await page.addInitScript(() => {
    window.goudiaMetrics = { lcp: 0, cls: 0 };
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) window.goudiaMetrics.lcp = entry.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.goudiaMetrics.cls += entry.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  const results = [];
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (let run = 1; run <= 3; run++) {
      await page.goto(origin);
      await page.evaluate(() => document.fonts.ready);
      await page.locator(".hero-image img").evaluate((image) => image.decode());
      await page.waitForLoadState("networkidle");
      // Fixed observation window after initial network idle, to include late layout shifts.
      await page.waitForTimeout(1000);
      const metrics = await page.evaluate(() => {
        const resources = performance.getEntriesByType("resource");
        const nav = performance.getEntriesByType("navigation")[0];
        return {
          ...window.goudiaMetrics,
          ttfb: nav.responseStart,
          domContentLoaded: nav.domContentLoadedEventEnd,
          transferredBytes: resources.reduce((sum, r) => sum + r.transferSize, nav.transferSize),
          requests: resources.length + 1,
          heroSource: document.querySelector(".hero-image img").currentSrc,
          jsBytes: resources.filter((r) => r.name.includes(".js")).reduce((sum, r) => sum + r.transferSize, 0),
        };
      });
      results.push({ width, run, ...metrics });
    }
  }
  await session.send("Network.setCacheDisabled", { cacheDisabled: false });
  await session.detach();
  return { environment: "Production build, localhost, Edge, cache navigateur désactivé, cache serveur chaud, sans ralentissement CPU/réseau", results };
}
