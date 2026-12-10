// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- Playwright CLI expression.
async (page) => {
  const origin = new URL('/', page.url()).origin;
  const report = { checks: [], layouts: [], accessibility: [], errors: [] };
  const check = (ok, message) => { if (!ok) throw new Error(message); report.checks.push(message); };
  page.on('pageerror', error => report.errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') report.errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400) report.errors.push(response.status() + ' ' + response.url()); });
  const settle = () => page.evaluate(() => Promise.all(document.getAnimations().map(animation => animation.finished.catch(() => {}))));
  const audit = async name => {
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } })).violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) })));
    report.accessibility.push({ name, violations });
    check(!violations.length, name + ' : axe ' + JSON.stringify(violations));
  };
  const names = ['Thiéboudienne', 'Yassa poulet', 'Brochettes de poulet', 'Pastels au poisson', 'Bissap'];
  const fillCart = async () => {
    await page.goto(origin + '/menu');
    for (const name of names) await page.getByRole('button', { name: 'Ajouter ' + name + ' au panier démo', exact: true }).click();
    await page.locator('header').getByRole('button', { name: 'Ouvrir le panier démo, 5 articles', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Votre panier démo' });
    await dialog.getByRole('link', { name: 'Voir le panier complet', exact: true }).click();
    await page.getByRole('heading', { name: 'Votre sélection', exact: true }).waitFor();
    const dismiss = page.getByRole('button', { name: 'Fermer la notification', exact: true });
    if (await dismiss.isVisible()) await dismiss.click();
  };
  const total = async () => (await page.locator('.basket-grand-total strong').innerText()).replace(/\s/g, ' ');
  const inspectLayout = async name => {
    await settle();
    const layout = await page.evaluate(() => {
      const visible = el => el.getClientRects().length && !el.closest('dialog:not([open])');
      const overflow = [...document.querySelectorAll('main *,header *,footer *, .bottom-nav *')].filter(el => {
        if (!visible(el) || ['img', 'svg', 'path', 'circle', 'rect'].includes(el.tagName.toLowerCase())) return false;
        const r = el.getBoundingClientRect();
        // The existing cart badge intentionally overlaps its 20px icon; its own
        // bounds and the navigation bounds must still stay inside the viewport.
        const contentOverflow = el.scrollWidth > el.clientWidth + 2 && !el.classList.contains('bottom-cart');
        return r.left < -1 || r.right > document.documentElement.clientWidth + 1 || contentOverflow;
      }).map(el => ({ tag: el.tagName, class: el.className, text: el.textContent.trim().slice(0, 60) }));
      const targets = [...document.querySelectorAll('a,button')].filter(el => visible(el) && !el.classList.contains('skip-link'));
      return { width: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, overflow, small: targets.filter(el => { const r = el.getBoundingClientRect(); return r.width < 43.5 || r.height < 43.5; }).map(el => el.outerHTML.slice(0, 180)), nav: document.querySelector('.bottom-nav').getBoundingClientRect().height, reserved: parseFloat(getComputedStyle(document.body).paddingBottom), scrollbarsHidden: [...document.querySelectorAll('*')].every(el => getComputedStyle(el).scrollbarWidth === 'none') };
    });
    report.layouts.push({ name, ...layout });
    check(layout.width <= layout.client && !layout.overflow.length, 'Aucun débordement ' + name + ': ' + JSON.stringify(layout.overflow));
    check(!layout.small.length, 'Cibles >=44px ' + name + ': ' + JSON.stringify(layout.small));
    check(layout.reserved + 1 >= layout.nav, 'Navigation basse réservée ' + name);
    check(layout.scrollbarsHidden, 'Barres masquées ' + name);
  };

  for (const state of ['vide', 'rempli']) {
    for (const size of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 844, height: 390 }, { width: 1024, height: 768 }, { width: 1440, height: 1000 }, { width: 1920, height: 1080 }, { width: 390, height: 844, text: 200 }, { width: 768, height: 1024, text: 200 }]) {
      await page.setViewportSize({ width: size.width, height: size.height });
      if (state === 'rempli') await fillCart(); else await page.goto(origin + '/panier');
      await page.evaluate(() => document.fonts.ready);
      if (size.text) await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await page.mouse.move(0, 0);
      const name = state + ' ' + size.width + '×' + size.height + (size.text ? ' texte 200%' : '');
      await inspectLayout(name);
      if (state === 'vide' && size.width === 390 && !size.text) {
        const cta = await page.locator('.basket-empty-state .button').boundingBox();
        const nav = await page.locator('.bottom-nav').boundingBox();
        check(cta.y + cta.height <= nav.y, 'Action du panier vide visible dès l’arrivée sur mobile 390px');
      }
      if (state === 'rempli') check(await total() === '11 500 FCFA', 'Total exact ' + name);
      if ([390, 768, 1440].includes(size.width) && !size.text) {
        await audit(name);
        for (const img of await page.locator('main img, footer img').all()) {
          if (await img.isVisible()) { await img.scrollIntoViewIfNeeded(); await img.evaluate(el => el.decode()); }
        }
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        await settle();
        await page.screenshot({ path: 'output/playwright/basket-' + state + '-' + size.width + '.png', fullPage: true });
      }
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await fillCart();
  check(await page.getByRole('navigation', { name: 'Navigation rapide' }).getByRole('link', { name: 'Ouvrir le panier démo, 5 articles', exact: true }).getAttribute('aria-current') === 'page', 'Panier actif dans la navigation basse');
  const increase = page.getByRole('button', { name: 'Augmenter la quantité de Yassa poulet', exact: true });
  await increase.focus();
  await page.keyboard.press('Space');
  check(await total() === '14 500 FCFA', 'Augmentation au clavier et total');
  await increase.click();
  check(await increase.isDisabled() && await total() === '17 500 FCFA', 'Limite démo cumulée respectée');
  await page.getByRole('button', { name: 'Diminuer la quantité de Yassa poulet', exact: true }).click();
  check(await total() === '14 500 FCFA', 'Diminution et total');
  check(await page.getByRole('button', { name: 'Diminuer la quantité de Thiéboudienne', exact: true }).isDisabled(), 'Une unité minimum, suppression séparée');
  await page.getByRole('button', { name: 'Supprimer Brochettes de poulet du panier', exact: true }).focus();
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.activeElement.textContent === 'Pastels au poisson');
  check(await total() === '11 000 FCFA', 'Suppression et focus sur l’article suivant');
  await page.getByRole('button', { name: 'Annuler', exact: true }).click();
  await page.waitForFunction(() => document.activeElement.textContent === 'Brochettes de poulet');
  check(await total() === '14 500 FCFA', 'Annulation restaure la ligne et son focus');

  await page.getByRole('button', { name: 'Supprimer Bissap du panier', exact: true }).click();
  await page.getByRole('button', { name: 'Ajouter Bissap au panier démo', exact: true }).click();
  await page.getByRole('button', { name: 'Ajouter Bissap au panier démo', exact: true }).click();
  await page.getByRole('button', { name: 'Annuler', exact: true }).click();
  check(await total() === '16 500 FCFA', 'Annulation conserve aussi les nouveaux ajouts');
  await page.getByRole('button', { name: 'Vider le panier', exact: true }).click();
  await page.waitForFunction(() => document.activeElement.id === 'basket-empty-title');
  check(await page.locator('.basket-line').count() === 0, 'Vidage complet et focus sur l’état vide');
  await audit('Panier vidé avec annulation');
  await page.getByRole('button', { name: 'Annuler', exact: true }).click();
  await page.getByRole('heading', { name: 'Votre sélection', exact: true }).waitFor();
  check(await total() === '16 500 FCFA' && await page.locator('.basket-line').count() === 5, 'Restauration de toute la sélection');

  await page.locator('.basket-lines').getByRole('link', { name: 'Yassa poulet', exact: true }).click();
  await page.getByRole('heading', { name: 'Yassa poulet', level: 1, exact: true }).waitFor();
  await page.getByRole('link', { name: 'Voir mon panier démo (2)', exact: true }).click();
  await page.getByRole('heading', { name: 'Votre sélection', exact: true }).waitFor();
  check(await total() === '16 500 FCFA', 'Aller-retour fiche conserve le panier');
  await page.locator('header').getByRole('button', { name: 'Ouvrir le panier démo, 8 articles', exact: true }).click();
  const preview = page.getByRole('dialog', { name: 'Votre panier démo' });
  await preview.getByRole('button', { name: 'Ajouter une portion de Thiéboudienne', exact: true }).click();
  await page.keyboard.press('Escape');
  await preview.waitFor({ state: 'hidden' });
  check(await total() === '19 000 FCFA', 'Aperçu et page partagent les mêmes quantités');
  await page.getByRole('navigation', { name: 'Navigation rapide' }).getByRole('link', { name: 'Menu', exact: true }).click();
  await page.locator('.catalogue-grid').waitFor();
  await page.getByRole('navigation', { name: 'Navigation rapide' }).getByRole('link', { name: 'Ouvrir le panier démo, 9 articles', exact: true }).click();
  await page.getByRole('heading', { name: 'Votre sélection', exact: true }).waitFor();
  check(await total() === '19 000 FCFA', 'Navigation basse ouvre la page sans perdre le panier');
  for (const name of names) await page.getByRole('button', { name: 'Supprimer ' + name + ' du panier', exact: true }).click();
  await page.waitForFunction(() => document.activeElement.id === 'basket-empty-title');
  check(await page.locator('.basket-line').count() === 0, 'Suppression du dernier article sans perte de focus');
  await page.getByRole('button', { name: 'Annuler', exact: true }).click();
  check(await page.locator('.basket-line').count() === 1 && await total() === '3 000 FCFA', 'Dernière suppression annulable uniquement');
  await page.reload();
  await page.getByRole('heading', { name: 'Votre prochaine découverte vous attend.', exact: true }).waitFor();
  check(await page.locator('.basket-line').count() === 0, 'Réinitialisation de la démonstration au rechargement');
  await page.getByRole('button', { name: 'Ajouter Pastels au poisson au panier démo', exact: true }).click();
  await page.getByRole('heading', { name: 'Votre sélection', exact: true }).waitFor();
  check(await total() === '1 500 FCFA', 'Suggestions utilisables depuis le panier vide');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  check(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === 'auto'), 'Mouvement réduit conservé');
  await audit('Panier rempli mouvement réduit');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  check(!report.errors.length, 'Aucune erreur console ou HTTP ' + JSON.stringify(report.errors));
  return report;
}
