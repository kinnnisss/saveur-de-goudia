// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- Playwright CLI expression.
async (page) => {
  const origin = new URL('/', page.url()).origin;
  const report = { checks: [], layouts: [], accessibility: [], errors: [] };
  const check = (value, message) => { if (!value) throw new Error(message); report.checks.push(message); };
  page.on('pageerror', error => report.errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error' && !message.text().includes('404')) report.errors.push(message.text()); });
  const settle = () => page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))));
  const audit = async name => {
    await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
    const violations = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } })).violations.map(v => ({ id: v.id, targets: v.nodes.map(n => n.target) })));
    report.accessibility.push({ name, violations });
    check(!violations.length, name + ' : axe ' + JSON.stringify(violations));
  };

  for (const path of ['/menu', '/menu/yassa']) {
    for (const size of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 768, height: 1024 }, { width: 844, height: 390 }, { width: 1024, height: 768 }, { width: 1440, height: 1000 }, { width: 1920, height: 1080 }, { width: 390, height: 844, text: 200 }, { width: 768, height: 1024, text: 200 }]) {
      await page.setViewportSize({ width: size.width, height: size.height });
      await page.goto(origin + path);
      if (path === '/menu') await page.locator('.catalogue-grid').waitFor();
      await page.evaluate(() => document.fonts.ready);
      if (size.text) await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await page.mouse.move(0, 0);
      await settle();
      const layout = await page.evaluate(() => {
        const visible = el => el.getClientRects().length && !el.closest('dialog:not([open])');
        const overflow = [...document.querySelectorAll('main *,header *,footer *, .bottom-nav *')].filter(el => {
          if (!visible(el) || ['img', 'svg', 'path', 'circle', 'rect', 'select', 'input'].includes(el.tagName.toLowerCase())) return false;
          const r = el.getBoundingClientRect();
          return r.left < -1 || r.right > document.documentElement.clientWidth + 1 || el.scrollWidth > el.clientWidth + 2;
        }).map(el => ({ tag: el.tagName, class: el.className, text: el.textContent.trim().slice(0, 60) }));
        const targets = [...document.querySelectorAll('a,button,input,select')].filter(el => visible(el) && !el.classList.contains('skip-link') && el.type !== 'checkbox');
        return { client: document.documentElement.clientWidth, width: document.documentElement.scrollWidth, overflow, small: targets.filter(el => { const r = el.getBoundingClientRect(); return r.width < 43.5 || r.height < 43.5; }).map(el => el.outerHTML.slice(0, 180)), reserved: parseFloat(getComputedStyle(document.body).paddingBottom), nav: document.querySelector('.bottom-nav').getBoundingClientRect().height, scrollbarsHidden: [...document.querySelectorAll('*')].every(el => getComputedStyle(el).scrollbarWidth === 'none') };
      });
      report.layouts.push({ path, ...size, ...layout });
      const name = path + ' ' + size.width + '×' + size.height + (size.text ? ' texte 200%' : '');
      check(layout.width <= layout.client && !layout.overflow.length, 'Débordement ' + name + ': ' + JSON.stringify(layout.overflow));
      check(!layout.small.length, 'Cibles >=44px ' + name + ': ' + JSON.stringify(layout.small));
      check(layout.reserved + 1 >= layout.nav, 'Espace navigation ' + name);
      check(layout.scrollbarsHidden, 'Barres masquées ' + name);
      if ([390, 768, 1440].includes(size.width) && !size.text) {
        await audit(name);
        for (const img of await page.locator('main img, footer img').all()) {
          if (await img.isVisible()) { await img.scrollIntoViewIfNeeded(); await img.evaluate(el => el.decode()); }
        }
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        await settle();
        await page.screenshot({ path: 'output/playwright/catalogue-' + (path === '/menu' ? 'menu' : 'plat') + '-' + size.width + '.png', fullPage: true });
      }
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + '/menu');
  const search = page.getByRole('searchbox', { name: 'Une envie en particulier ?' });
  await search.fill('thieboudienne');
  await page.waitForFunction(() => document.querySelectorAll('.catalogue-grid article').length === 1);
  check(await page.locator('.catalogue-grid h3').innerText() === 'Thiéboudienne', 'Recherche sans accents');
  await page.getByRole('button', { name: 'Effacer la recherche', exact: true }).click();
  await page.waitForFunction(() => document.querySelectorAll('.catalogue-grid article').length === 6);
  await search.pressSequentially('poulet', { delay: 30 });
  await page.waitForFunction(() => document.querySelectorAll('.catalogue-grid article').length === 2);
  check(await search.inputValue() === 'poulet', 'Saisie rapide sans perte de caractères');
  await page.getByRole('button', { name: 'Grillades', exact: true }).click();
  await page.waitForFunction(() => document.querySelectorAll('.catalogue-grid article').length === 1);
  check(await page.locator('.catalogue-grid h3').innerText() === 'Brochettes de poulet', 'Recherche et catégorie combinées');
  await page.reload();
  await page.locator('.catalogue-grid').waitFor();
  check(await search.inputValue() === 'poulet' && await page.getByRole('button', { name: 'Grillades', exact: true }).getAttribute('aria-pressed') === 'true', 'Filtres conservés au rechargement');
  await page.getByRole('button', { name: 'Réinitialiser les filtres', exact: true }).click();
  await page.getByRole('button', { name: 'Filtrer et trier', exact: true }).click();
  await page.getByRole('checkbox', { name: 'Disponibles uniquement' }).click();
  await page.waitForFunction(() => document.querySelector('.availability-filter input').checked);
  await page.waitForFunction(() => document.querySelectorAll('.catalogue-grid article').length === 5);
  check(!await page.locator('.catalogue-grid').getByRole('link', { name: 'Mafé', exact: true }).count(), 'Plat épuisé exclu du filtre disponible');
  await page.getByRole('combobox', { name: 'Trier par' }).selectOption('prix-croissant');
  await page.waitForFunction(() => document.querySelector('.catalogue-grid h3').textContent === 'Bissap');
  check(true, 'Tri croissant');
  await page.getByRole('combobox', { name: 'Trier par' }).selectOption('prix-decroissant');
  await page.waitForFunction(() => document.querySelector('.catalogue-grid h3').textContent === 'Brochettes de poulet');
  check(true, 'Tri décroissant');
  await search.fill('aucunplat');
  await page.getByRole('heading', { name: 'Aucune saveur trouvée pour l’instant.' }).waitFor();
  await audit('Recherche vide mobile');
  await page.getByRole('button', { name: 'Afficher tout le menu', exact: true }).click();
  await page.waitForFunction(() => document.querySelectorAll('.catalogue-grid article').length === 6);
  check(await search.inputValue() === '', 'Réinitialisation de tous les filtres');

  await page.getByRole('button', { name: 'Traditionnels', exact: true }).click();
  await page.getByRole('link', { name: 'Yassa poulet', exact: true }).click();
  await page.getByRole('heading', { name: 'Yassa poulet', exact: true, level: 1 }).waitFor();
  await page.getByRole('button', { name: 'Augmenter la quantité', exact: true }).click();
  await page.getByRole('button', { name: 'Ajouter 2 × Yassa poulet au panier démo', exact: true }).click();
  await page.getByRole('link', { name: 'Voir mon panier démo (2)', exact: true }).click();
  await page.getByRole('heading', { name: 'Votre sélection', exact: true }).waitFor();
  check((await page.locator('.basket-grand-total').innerText()).replace(/\s/g, ' ').includes('6 000 FCFA'), 'Quantité et total exacts depuis une fiche');
  await audit('Panier depuis fiche mobile');
  await page.goBack();
  await page.getByRole('heading', { name: 'Yassa poulet', level: 1, exact: true }).waitFor();
  await page.getByRole('button', { name: 'Ajouter 1 × Yassa poulet au panier démo', exact: true }).click();
  check(await page.getByRole('button', { name: 'Limite démo atteinte', exact: true }).isDisabled(), 'Limite cumulée de quantité respectée');
  await page.getByRole('navigation', { name: 'Fil d’Ariane' }).getByRole('link', { name: 'Le menu', exact: true }).click();
  await page.locator('.catalogue-grid').waitFor();
  check(await page.getByRole('button', { name: 'Traditionnels', exact: true }).getAttribute('aria-pressed') === 'true', 'Retour fiche vers catalogue filtré');
  check(await page.locator('header .cart-count').innerText() === '3', 'Panier conservé entre routes');
  await page.getByRole('link', { name: 'Mafé', exact: true }).click();
  await page.getByRole('heading', { name: 'Mafé', exact: true, level: 1 }).waitFor();
  check(await page.getByRole('button', { name: 'Mafé : indisponible', exact: true }).isDisabled(), 'Fiche épuisée non commandable');
  await page.goBack();
  await page.locator('.catalogue-grid').waitFor();
  check(new URL(page.url()).searchParams.get('categorie') === 'traditionnels', 'Retour navigateur conserve le filtre');

  await page.getByRole('button', { name: 'Ouvrir la navigation', exact: true }).click();
  await settle();
  const menu = page.getByRole('navigation', { name: 'Navigation mobile' });
  check(await menu.getByRole('link', { name: 'Le menu', exact: true }).getAttribute('aria-current') === 'location', 'Section menu active dans le panneau mobile');
  await menu.getByRole('link', { name: 'Notre histoire', exact: true }).click();
  await page.waitForURL(origin + '/#histoire');
  await page.getByRole('heading', { name: 'Tout commence par une histoire de famille.' }).waitFor();
  check(await page.locator('header .cart-count').innerText() === '3', 'Panier conservé au retour accueil');
  await page.locator('.category').filter({ hasText: 'Boissons' }).click();
  await page.waitForFunction(() => document.querySelector('.catalogue-grid h3')?.textContent === 'Bissap');
  check(true, 'Catégorie accueil reliée au menu filtré');
  await page.getByRole('link', { name: 'Bissap', exact: true }).click();
  await page.getByRole('heading', { name: 'Dans ce verre', exact: true }).waitFor();
  check(true, 'Fiche boisson adaptée');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await audit('Fiche boisson mouvement réduit');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(origin + '/menu/pastels');
  check(await page.getByRole('heading', { name: 'Pastels au poisson', exact: true, level: 1 }).count() === 1, 'Fiche entrée accessible directement');
  await page.goto(origin + '/menu/brochettes-poulet');
  check(await page.getByRole('heading', { name: 'Brochettes de poulet', exact: true, level: 1 }).count() === 1, 'Fiche grillade accessible directement');
  const missing = await page.goto(origin + '/menu/plat-inconnu');
  check(missing.status() === 404, 'Fiche inconnue renvoie 404');
  check(!report.errors.length, 'Console sans erreur : ' + JSON.stringify(report.errors));
  await page.goto(origin + '/menu');
  return report;
}
