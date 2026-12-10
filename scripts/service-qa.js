// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- Playwright CLI expression.
async (page) => {
  const origin = new URL('/', page.url()).origin;
  const report = { checks: [], layouts: [], accessibility: [], errors: [] };
  const check = (ok, message) => { if (!ok) throw new Error(message); report.checks.push(message); };
  page.on('pageerror', error => report.errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') report.errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400) report.errors.push(response.status() + ' ' + response.url()); });
  const settle = () => page.evaluate(() => Promise.all(document.getAnimations().map(animation => animation.finished.catch(() => {}))));
  const money = async selector => (await page.locator(selector).innerText()).replace(/\s/g, ' ');
  const dismissToast = async () => { const close = page.getByRole('button', { name: 'Fermer la notification', exact: true }); if (await close.isVisible()) await close.click(); };
  const start = async () => {
    await page.goto(origin + '/menu');
    for (const name of ['Thiéboudienne', 'Yassa poulet', 'Brochettes de poulet', 'Pastels au poisson', 'Bissap']) await page.getByRole('button', { name: 'Ajouter ' + name + ' au panier démo', exact: true }).click();
    await dismissToast();
    await page.locator('header').getByRole('button', { name: 'Ouvrir le panier démo, 5 articles', exact: true }).click();
    await page.getByRole('dialog').getByRole('link', { name: 'Voir le panier complet', exact: true }).click();
    await page.getByRole('link', { name: 'Choisir mon mode de service', exact: true }).click();
    await page.getByRole('heading', { name: 'À votre façon.', exact: true }).waitFor();
  };
  const audit = async name => {
    // Focus and fragment navigation use native smooth scrolling. Audit the settled
    // viewport so a moving target is not momentarily covered by the fixed nav.
    await page.evaluate(() => new Promise(resolve => {
      let lastY = window.scrollY;
      let stable = 0;
      const frame = () => {
        stable = Math.abs(window.scrollY - lastY) < .5 ? stable + 1 : 0;
        lastY = window.scrollY;
        if (stable >= 4) resolve(); else requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }));
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } })).violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) })));
    report.accessibility.push({ name, violations });
    check(!violations.length, name + ' : axe ' + JSON.stringify(violations));
  };
  const continueToBasket = async () => {
    await page.getByRole('button', { name: 'Continuer vers la finalisation', exact: true }).click();
    await page.waitForURL('**/commande/finalisation');
    await page.locator('.checkout-mode').waitFor();
    check(true, 'Choix du service enregistré et finalisation ouverte');
    await page.locator('.checkout-summary').getByRole('link', { name: 'Modifier les articles', exact: true }).click();
    await page.waitForURL('**/panier');
  };
  const layout = async name => {
    await settle();
    const result = await page.evaluate(() => {
      const visible = el => el.getClientRects().length && !el.closest('dialog:not([open])');
      const overflow = [...document.querySelectorAll('main *,header *,footer *,.bottom-nav *')].filter(el => {
        if (!visible(el) || el.classList.contains('sr-only') || ['img', 'svg', 'path', 'circle', 'rect', 'input'].includes(el.tagName.toLowerCase())) return false;
        const r = el.getBoundingClientRect();
        return r.left < -1 || r.right > document.documentElement.clientWidth + 1 || (el.scrollWidth > el.clientWidth + 2 && !el.classList.contains('bottom-cart'));
      }).map(el => ({ tag: el.tagName, class: el.className, text: el.textContent.trim().slice(0, 60) }));
      // Native radio targets include their entire associated label.
      const targets = [...document.querySelectorAll('a,button,label.service-option')].filter(el => visible(el) && !el.classList.contains('skip-link'));
      return { width: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, overflow, small: targets.filter(el => { const r = el.getBoundingClientRect(); return r.width < 43.5 || r.height < 43.5; }).map(el => el.outerHTML.slice(0, 160)), nav: document.querySelector('.bottom-nav').getBoundingClientRect().height, reserved: parseFloat(getComputedStyle(document.body).paddingBottom), hiddenScrollbars: [...document.querySelectorAll('*')].every(el => getComputedStyle(el).scrollbarWidth === 'none') };
    });
    report.layouts.push({ name, ...result });
    check(result.width <= result.client && !result.overflow.length, 'Aucun débordement ' + name + ': ' + JSON.stringify(result.overflow));
    check(!result.small.length, 'Cibles >=44px ' + name + ': ' + JSON.stringify(result.small));
    check(result.reserved + 1 >= result.nav, 'Navigation basse réservée ' + name);
    check(result.hiddenScrollbars, 'Barres masquées ' + name);
  };
  const capture = async name => {
    for (const img of await page.locator('main img, footer img').all()) if (await img.isVisible()) { await img.scrollIntoViewIfNeeded(); await img.evaluate(el => el.decode()); }
    await page.evaluate(() => { document.activeElement.blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
    await page.mouse.move(0, 0);
    await settle();
    await page.screenshot({ path: 'output/playwright/service-' + name + '.png', fullPage: true });
  };

  await page.setViewportSize({ width: 390, height: 844 });
  await start();
  check(await page.locator('input[name=service]:checked').count() === 0, 'Aucun service présélectionné');
  check(await money('.service-total strong') === '11 500 FCFA', 'Total issu du panier sans frais inventés');
  await page.getByRole('button', { name: 'Continuer vers la finalisation', exact: true }).click();
  check(await page.locator('#service-error').innerText() !== '', 'Erreur explicite sans choix');
  check(await page.getByRole('radio', { name: 'Livraison', exact: true }).evaluate(el => el === document.activeElement), 'Erreur : focus sur le premier choix');
  await audit('Validation sans choix');
  await page.keyboard.press('Space');
  check(await page.getByRole('radio', { name: 'Livraison', exact: true }).isChecked(), 'Sélection par Espace');
  check(await page.locator('#service-error').innerText() === '', 'Erreur effacée après sélection');
  await page.keyboard.press('ArrowRight');
  check(await page.getByRole('radio', { name: 'Retrait', exact: true }).isChecked(), 'Flèche droite : Retrait');
  await page.keyboard.press('ArrowRight');
  check(await page.getByRole('radio', { name: 'Sur place', exact: true }).isChecked(), 'Flèche droite : Sur place');
  check((await page.locator('.service-detail-notice').innerText()).includes('ne constitue pas une réservation'), 'Sur place sans fausse réservation');
  check(await page.locator('input[name=service]:checked').count() === 1, 'Un seul service sélectionné');
  check(await page.getByRole('radio', { name: 'Sur place', exact: true }).evaluate(el => getComputedStyle(el.closest('label')).outlineStyle === 'solid'), 'Focus visible sur toute la carte');
  await continueToBasket();
  await page.locator('#basket-service').waitFor();
  check((await page.locator('#basket-service').innerText()).includes('Sur place'), 'Choix enregistré dans le panier');
  check(await money('.basket-grand-total strong') === '11 500 FCFA', 'Enregistrement conserve les articles et le total');
  await page.getByRole('link', { name: 'Modifier mon mode de service', exact: true }).click();
  check(await page.getByRole('radio', { name: 'Sur place', exact: true }).isChecked(), 'Choix enregistré présélectionné au retour');
  await page.getByRole('radio', { name: 'Retrait', exact: true }).check();
  await page.getByRole('link', { name: 'Retour au panier', exact: true }).click();
  check((await page.locator('#basket-service').innerText()).includes('Sur place'), 'Quitter sans enregistrer conserve le précédent choix');
  await page.getByRole('link', { name: 'Modifier mon mode de service', exact: true }).click();
  check(await page.getByRole('radio', { name: 'Sur place', exact: true }).isChecked(), 'Réouverture après abandon reprend le choix enregistré');
  for (const mode of ['Livraison', 'Retrait']) {
    await page.getByRole('radio', { name: mode, exact: true }).check();
    await continueToBasket();
    await page.locator('#basket-service').waitFor();
    check((await page.locator('#basket-service').innerText()).includes(mode), 'Enregistrement ' + mode);
    await page.getByRole('link', { name: 'Modifier mon mode de service', exact: true }).click();
    await page.waitForURL('**/commande/service');
    await page.getByRole('radio', { name: mode, exact: true }).waitFor();
  }
  await page.goBack();
  await page.locator('#basket-service').waitFor();
  check((await page.locator('#basket-service').innerText()).includes('Retrait'), 'Retour navigateur conserve le choix');
  await page.goForward();
  await page.getByRole('heading', { name: 'À votre façon.', exact: true }).waitFor();
  check(await page.getByRole('radio', { name: 'Retrait', exact: true }).isChecked(), 'Avancer navigateur conserve le choix');
  await page.locator('header').getByRole('button', { name: 'Ouvrir le panier démo, 5 articles', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Ajouter une portion de Yassa poulet', exact: true }).click();
  await page.keyboard.press('Escape');
  check(await money('.service-total strong') === '14 500 FCFA', 'Récapitulatif synchronisé avec l’aperçu du panier');
  await page.locator('header').getByRole('button', { name: 'Ouvrir le panier démo, 6 articles', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Vider le panier', exact: true }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('heading', { name: 'Votre panier est vide.', exact: true }).waitFor();
  check(await page.getByRole('button', { name: 'Continuer vers la finalisation', exact: true }).count() === 0, 'Panier vidé : enregistrement remplacé par accès au menu');
  await audit('Panier vidé depuis aperçu');
  await page.reload();
  await page.getByRole('radio', { name: 'Livraison', exact: true }).waitFor();
  check(await page.locator('input[name=service]:checked').count() === 0 && await page.locator('.service-empty').isVisible(), 'Rechargement réinitialise panier et préférence');

  for (const state of ['initial', 'Livraison', 'Retrait', 'Sur place']) {
    for (const size of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 844, height: 390 }, { width: 1024, height: 768 }, { width: 1440, height: 1000 }, { width: 1920, height: 1080 }, { width: 390, height: 844, text: 200 }, { width: 768, height: 1024, text: 200 }]) {
      await page.setViewportSize({ width: size.width, height: size.height });
      await start();
      if (state !== 'initial') await page.getByRole('radio', { name: state, exact: true }).check();
      await page.evaluate(() => document.fonts.ready);
      if (size.text) await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      const name = state + ' ' + size.width + '×' + size.height + (size.text ? ' texte 200%' : '');
      await layout(name);
      check(await money('.service-total strong') === '11 500 FCFA', 'Total exact ' + name);
      if ([390, 768, 1440].includes(size.width) && !size.text) {
        await audit(name);
        await capture(state.toLowerCase().replace(' ', '-') + '-' + size.width);
      }
    }
  }
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1024 });
    await page.goto(origin + '/commande/service');
    await page.evaluate(() => document.fonts.ready);
    await layout('Vide ' + width);
    await audit('Vide ' + width);
    await capture('vide-' + width);
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('radio', { name: 'Retrait', exact: true }).check();
  check(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === 'auto' && parseFloat(getComputedStyle(document.querySelector('.service-option')).transitionDuration) === 0), 'Mouvement réduit respecté');
  await page.emulateMedia({ forcedColors: 'active' });
  check(await page.getByRole('radio', { name: 'Retrait', exact: true }).evaluate(el => getComputedStyle(el).appearance === 'auto'), 'Radio natif en couleurs forcées');
  await page.emulateMedia({ reducedMotion: 'no-preference', forcedColors: 'none' });
  check(!report.errors.length, 'Aucune erreur console ou HTTP : ' + JSON.stringify(report.errors));
  return report;
}

