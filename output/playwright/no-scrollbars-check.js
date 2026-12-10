async (page) => {
  const layouts = [];
  const check = (ok, message) => { if (!ok) throw new Error(message); };
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('http://127.0.0.1:3001/');
    await page.evaluate(() => document.fonts.ready);
    await page.locator('.hero-image img').evaluate(el => el.decode());
    await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))));
    const styles = await page.evaluate(() => ({
      width: innerWidth,
      client: document.documentElement.clientWidth,
      hidden: [document.documentElement, ...document.querySelectorAll('.category-list, dialog, .mobile-navigation-body')].every(el => getComputedStyle(el).scrollbarWidth === 'none')
    }));
    check(styles.hidden && styles.width === styles.client, 'Hidden scrollbars at ' + width);
    await page.screenshot({ path: 'output/playwright/no-scrollbars-' + width + '.png' });
    await page.keyboard.press('PageDown');
    await page.waitForFunction(() => scrollY > 100);
    layouts.push({ width, hidden: true, keyboardScroll: true });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:3001/');
  await page.mouse.move(200, 400);
  await page.mouse.wheel(0, 500);
  await page.waitForFunction(() => scrollY > 100);
  const categories = page.locator('.category-list');
  await categories.scrollIntoViewIfNeeded();
  await categories.evaluate(el => { el.scrollLeft = 200; });
  await page.waitForFunction(() => document.querySelector('.category-list').scrollLeft > 50);
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('http://127.0.0.1:3001/');
  await page.getByRole('button', { name: 'Ouvrir la navigation', exact: true }).click();
  await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))));
  await page.mouse.move(180, 240);
  await page.mouse.wheel(0, 500);
  await page.waitForFunction(() => document.querySelector('.mobile-navigation-body').scrollTop > 20);
  await page.screenshot({ path: 'output/playwright/no-scrollbars-navigation.png' });
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'hidden' });
  await page.getByRole('button', { name: 'Ouvrir le panier démo, 0 article', exact: true }).first().click();
  const cart = page.getByRole('dialog', { name: 'Votre panier démo' });
  check(await cart.evaluate(el => getComputedStyle(el).scrollbarWidth === 'none'), 'Cart scrollbar hidden');
  await cart.evaluate(el => { el.scrollTop = el.scrollHeight; });
  check(await cart.evaluate(el => el.scrollTop > 0), 'Cart scroll preserved');
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('http://127.0.0.1:3001/');
  return { layouts, pageWheel: true, horizontalCategories: true, mobileMenuWheel: true, cartScroll: true };
}
