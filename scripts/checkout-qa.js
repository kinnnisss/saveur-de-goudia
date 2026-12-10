// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- Playwright CLI expression.
async (page) => {
  const origin = new URL('/', page.url()).origin;
  const report = { checks: [], layouts: [], accessibility: [], errors: [], writes: [] };
  const check = (ok, message) => { if (!ok) throw new Error(message); report.checks.push(message); };
  page.on('pageerror', e => report.errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') report.errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) report.errors.push(r.status() + ' ' + r.url()); });
  page.on('request', r => { if (!['GET', 'HEAD'].includes(r.method())) report.writes.push(r.method() + ' ' + r.url()); });
  const settle = async () => {
    await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))));
    await page.evaluate(() => new Promise(resolve => { let y = scrollY; let stable = 0; const frame = () => { stable = Math.abs(scrollY - y) < .5 ? stable + 1 : 0; y = scrollY; if (stable >= 4) resolve(); else requestAnimationFrame(frame); }; requestAnimationFrame(frame); }));
  };
  const audit = async name => {
    await settle();
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } })).violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) })));
    report.accessibility.push({ name, violations }); check(!violations.length, 'axe ' + name + ': ' + JSON.stringify(violations));
  };
  const layout = async name => {
    await settle();
    const result = await page.evaluate(() => {
      const visible = el => el.getClientRects().length && !el.closest('dialog:not([open])');
      const overflow = [...document.querySelectorAll('main *,header *,footer *,.bottom-nav *')].filter(el => {
        if (!visible(el) || el.classList.contains('sr-only') || ['img', 'svg', 'path', 'circle', 'rect', 'input', 'textarea'].includes(el.tagName.toLowerCase())) return false;
        const r = el.getBoundingClientRect();
        return r.left < -1 || r.right > document.documentElement.clientWidth + 1 || (el.scrollWidth > el.clientWidth + 2 && !el.classList.contains('bottom-cart'));
      }).map(el => ({ tag: el.tagName, class: el.className, text: el.textContent.trim().slice(0, 60) }));
      const targets = [...document.querySelectorAll('a,button,input,textarea')].filter(el => visible(el) && !el.classList.contains('skip-link'));
      return { width: document.documentElement.scrollWidth, client: document.documentElement.clientWidth, overflow, small: targets.filter(el => { const r = el.getBoundingClientRect(); return r.width < 43.5 || r.height < 43.5; }).map(el => el.outerHTML.slice(0, 140)), nav: document.querySelector('.bottom-nav').getBoundingClientRect().height, reserved: parseFloat(getComputedStyle(document.body).paddingBottom), scrollbars: [...document.querySelectorAll('*')].every(el => getComputedStyle(el).scrollbarWidth === 'none') };
    });
    report.layouts.push({ name, ...result });
    check(result.width <= result.client && !result.overflow.length, 'Aucun débordement ' + name + ': ' + JSON.stringify(result.overflow));
    check(!result.small.length, 'Cibles >=44px ' + name + ': ' + JSON.stringify(result.small));
    check(result.reserved + 1 >= result.nav, 'Navigation basse réservée ' + name);
    check(result.scrollbars, 'Barres masquées ' + name);
  };
  const capture = async name => {
    for (const img of await page.locator('main img,footer img').all()) if (await img.isVisible()) { await img.scrollIntoViewIfNeeded(); await img.evaluate(el => el.decode()); }
    await page.evaluate(() => { document.activeElement.blur(); window.scrollTo({ top: 0, behavior: 'instant' }); });
    await page.mouse.move(0, 0); await settle();
    await page.screenshot({ path: 'output/playwright/checkout-' + name + '.png', fullPage: true });
  };
  const addMeals = async () => {
    for (const name of ['Yassa poulet', 'Bissap']) await page.getByRole('button', { name: 'Ajouter ' + name + ' au panier démo', exact: true }).click();
    const dismiss = page.getByRole('button', { name: 'Fermer la notification', exact: true }); if (await dismiss.isVisible()) await dismiss.click();
  };
  const setup = async mode => {
    await page.goto(origin + '/menu'); await addMeals();
    await page.locator('header').getByRole('button', { name: 'Ouvrir le panier démo, 2 articles', exact: true }).click();
    await page.getByRole('dialog').getByRole('link', { name: 'Voir le panier complet', exact: true }).click();
    await page.getByRole('link', { name: 'Choisir mon mode de service', exact: true }).click();
    await page.getByRole('radio', { name: mode, exact: true }).check();
    await page.getByRole('button', { name: 'Continuer vers la finalisation', exact: true }).click();
    await page.waitForURL('**/commande/finalisation'); await page.locator('#checkout-name').waitFor();
  };
  const submit = () => page.getByRole('button', { name: 'Simuler la finalisation', exact: true }).click();
  const example = () => page.getByRole('button', { name: 'Essayer avec un exemple', exact: true }).click();
  const total = async () => (await page.locator('.checkout-summary .service-total strong').innerText()).replace(/\s/g, ' ');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + '/commande/finalisation');
  check(await page.locator('.checkout-guard').isVisible(), 'Accès direct sans panier : orientation vers le menu');
  await page.locator('.checkout-guard').getByRole('link', { name: 'Découvrir le menu' }).click();
  await page.waitForURL('**/menu'); await addMeals(); await page.goBack();
  await page.waitForURL('**/commande/finalisation');
  check(await page.locator('.checkout-guard').getByRole('link', { name: 'Choisir mon mode de service', exact: true }).isVisible(), 'Panier sans service : orientation vers le choix');
  await audit('Service manquant'); await layout('Service manquant 390');

  await setup('Livraison');
  check(await total() === '4 000 FCFA', 'Total du panier sans frais inventés');
  await page.locator('#checkout-name').focus(); await page.keyboard.press('Tab');
  check(await page.locator('.checkout-field-error').count() === 0, 'Pas d’erreur prématurée pour un champ vide');
  await submit();
  await page.waitForFunction(() => document.activeElement.classList.contains('checkout-errors'));
  check(await page.locator('.checkout-errors li').count() === 4, 'Résumé des quatre champs requis et focus');
  await audit('Erreurs livraison'); await layout('Erreurs livraison 390'); await capture('erreurs-390');
  await page.locator('.checkout-errors a').first().click();
  check(await page.locator('#checkout-name').evaluate(el => el === document.activeElement), 'Lien d’erreur mène au champ');
  await page.locator('#checkout-name').fill('Démo conservée'); await example();
  check(await page.locator('#checkout-name').inputValue() === 'Démo conservée', 'Exemple ne remplace pas une saisie existante');
  check(await page.locator('.checkout-errors').count() === 0, 'Exemple répare les champs vides');
  await page.locator('#checkout-phone').fill('abc'); await submit();
  check(await page.locator('#checkout-phone').getAttribute('aria-invalid') === 'true', 'Téléphone invalide signalé');
  check(await page.locator('#checkout-address').inputValue() === 'Adresse fictive pour cet essai', 'Échec conserve les autres champs');
  await page.locator('#checkout-phone').fill('00 000 00 00');
  await page.locator('#checkout-note').fill('Texte fictif pour le parcours');
  await page.locator('.checkout-summary').getByRole('link', { name: 'Modifier les articles', exact: true }).click();
  await page.getByRole('button', { name: 'Augmenter la quantité de Yassa poulet', exact: true }).click();
  await page.getByRole('link', { name: 'Finaliser en mode démo', exact: true }).click();
  await page.locator('#checkout-name').waitFor();
  check(await total() === '7 000 FCFA' && await page.locator('#checkout-name').inputValue() === 'Démo conservée', 'Aller-retour panier conserve le brouillon et actualise le montant');
  await page.getByRole('link', { name: 'Modifier le service', exact: true }).click();
  await page.getByRole('radio', { name: 'Retrait', exact: true }).check();
  await page.getByRole('button', { name: 'Continuer vers la finalisation', exact: true }).click();
  await page.locator('#checkout-name').waitFor();
  check(await page.locator('#checkout-address').count() === 0 && await page.locator('#checkout-guests').count() === 0, 'Retrait affiche uniquement les informations utiles');
  check(await page.locator('#checkout-note').inputValue() === 'Texte fictif pour le parcours', 'Changer de service conserve les informations communes');
  await submit();
  await page.waitForFunction(() => document.activeElement.id === 'checkout-complete-title');
  check((await page.locator('.checkout-result').innerText()).includes('Aucune commande envoyée, aucun paiement effectué.'), 'Résultat explicitement simulé et focus visible');
  check(!(await page.locator('.checkout-result-details').innerText()).includes('Adresse fictive'), 'Adresse du précédent mode absente du résultat');
  await audit('Résultat retrait');
  await page.getByRole('button', { name: 'Reprendre le formulaire', exact: true }).click();
  await page.waitForFunction(() => document.activeElement.id === 'checkout-name');
  check(await page.locator('#checkout-name').inputValue() === 'Démo conservée', 'Reprise du formulaire sans perte de saisie');
  await page.getByRole('link', { name: 'Modifier le service', exact: true }).click();
  await page.getByRole('radio', { name: 'Sur place', exact: true }).check();
  await page.getByRole('button', { name: 'Continuer vers la finalisation', exact: true }).click();
  await page.locator('#checkout-guests').fill('0'); await submit();
  check(await page.locator('#checkout-guests').getAttribute('aria-invalid') === 'true', 'Nombre de personnes positif requis');
  await page.locator('#checkout-guests').fill('3'); await submit();
  await page.locator('.checkout-result').waitFor();
  check((await page.locator('.checkout-result-details').innerText()).includes('Nombre de personnes\n3'), 'Nombre de personnes dans le résultat sur place');
  await page.locator('header').getByRole('button', { name: 'Ouvrir le panier démo, 3 articles', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Ajouter une portion de Bissap', exact: true }).click();
  await page.keyboard.press('Escape');
  await page.locator('#checkout-name').waitFor();
  check(await page.locator('.checkout-result').count() === 0 && await total() === '8 000 FCFA', 'Changer le panier invalide le résultat précédent');
  check(await page.locator('#checkout-name').inputValue() === 'Démo conservée', 'Brouillon préservé après invalidation du résultat');
  await page.locator('header').getByRole('button', { name: 'Ouvrir le panier démo, 4 articles', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Vider le panier', exact: true }).click(); await page.keyboard.press('Escape');
  check(await page.locator('.checkout-guard').isVisible(), 'Panier vidé : simulation impossible');

  for (const mode of ['Livraison', 'Retrait', 'Sur place']) {
    for (const size of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 844, height: 390 }, { width: 1024, height: 768 }, { width: 1440, height: 1000 }, { width: 1920, height: 1080 }, { width: 390, height: 844, text: true }, { width: 768, height: 1024, text: true }]) {
      await page.setViewportSize({ width: size.width, height: size.height }); await setup(mode); await example();
      await page.evaluate(() => document.fonts.ready);
      if (size.text) await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      const name = mode + ' ' + size.width + (size.text ? ' texte 200%' : '');
      await layout(name); check(await total() === '4 000 FCFA', 'Total exact ' + name);
      if ([390, 768, 1440].includes(size.width) && !size.text) {
        await audit(name); await capture(mode.toLowerCase().replace(' ', '-') + '-' + size.width);
        await submit(); await page.locator('.checkout-result').waitFor(); await layout('Résultat ' + name); await audit('Résultat ' + name); await capture('resultat-' + mode.toLowerCase().replace(' ', '-') + '-' + size.width);
      }
      if (size.text) { await submit(); await page.locator('.checkout-result').waitFor(); await layout('Résultat ' + name); }
    }
  }
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1024 }); await page.goto(origin + '/commande/finalisation');
    await page.locator('.checkout-guard').waitFor(); await layout('Vide ' + width); await audit('Vide ' + width); await capture('vide-' + width);
  }
  await setup('Livraison');
  check(await page.locator('#checkout-name').inputValue() === '', 'Rechargement efface les coordonnées et les anciennes préférences');
  await example(); await submit(); await page.locator('.checkout-result').waitFor();
  check(await page.evaluate(() => localStorage.length === 0 && sessionStorage.length === 0), 'Aucun stockage durable des informations');
  check(!page.url().includes('?') && !page.url().includes('Client'), 'Aucune donnée de formulaire dans l’URL');
  check(report.writes.length === 0, 'Aucune requête d’envoi : ' + JSON.stringify(report.writes));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  check(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior === 'auto'), 'Mouvement réduit respecté');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  check(report.errors.length === 0, 'Aucune erreur console ou HTTP : ' + JSON.stringify(report.errors));
  return report;
}
