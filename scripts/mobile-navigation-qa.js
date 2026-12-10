/* Open the local preview first, then run with playwright-cli run-code --filename. */
// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- CLI function expression.
async (page) => {
  const origin = new URL("/", page.url()).href;
  const results = { browser: page.context().browser().version(), checks: [], layouts: [], accessibility: [], errors: [] };
  const check = (condition, name) => {
    if (!condition) throw new Error(name);
    results.checks.push(name);
  };
  page.on("pageerror", (error) => results.errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") results.errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) results.errors.push(`${response.status()} ${response.url()}`);
  });
  const trigger = page.getByRole("button", { name: "Ouvrir la navigation", exact: true, includeHidden: true });
  const dialog = page.getByRole("dialog", { name: "Menu de navigation", exact: true });
  const close = dialog.getByRole("button", { name: "Fermer le menu de navigation" });
  const settle = () => page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
  const open = async () => {
    // Click the visible sticky trigger without Playwright scrolling its ancestor.
    const rect = await trigger.boundingBox();
    await page.mouse.click(rect.x + rect.width / 2, rect.y + rect.height / 2);
    await dialog.waitFor({ state: "visible" });
    await settle();
  };
  const closed = async () => {
    await dialog.waitFor({ state: "hidden" });
    await settle();
    check(await trigger.getAttribute("aria-expanded") === "false", "État fermé annoncé");
    check(await page.evaluate(() => document.body.style.overflow !== "hidden"), "Défilement de la page rétabli");
  };
  const audit = async (name) => {
    await settle();
    await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const violations = await page.evaluate(async () => (await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] },
    })).violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target) })));
    results.accessibility.push({ name, violations });
    check(violations.length === 0, `Axe : ${name} ${JSON.stringify(violations)}`);
  };

  for (const size of [{ width: 320, height: 640 }, { width: 390, height: 844 }, { width: 430, height: 932 }, { width: 768, height: 1024 }, { width: 844, height: 390 }]) {
    await page.setViewportSize(size);
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    await open();
    const layout = await dialog.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const body = el.querySelector(".mobile-navigation-body");
      const links = [...el.querySelectorAll("nav a")];
      const closeRect = el.querySelector("button").getBoundingClientRect();
      return {
        width: innerWidth, height: innerHeight, x: r.x, y: r.y, panelWidth: r.width, panelHeight: r.height,
        overflow: body.scrollWidth > body.clientWidth || document.documentElement.scrollWidth > innerWidth,
        scrollable: body.scrollHeight > body.clientHeight,
        smallTargets: links.filter((a) => a.getBoundingClientRect().height < 56).length,
        closeSize: [closeRect.width, closeRect.height],
        font: getComputedStyle(links[0]).fontFamily,
        fontSize: getComputedStyle(links[0]).fontSize,
        active: el.querySelector("[aria-current]")?.getAttribute("href"),
        invalidLinks: links.filter((a) => a.hash ? !document.getElementById(a.hash.slice(1)) : !['/', '/menu'].includes(a.pathname)).length,
      };
    });
    results.layouts.push(layout);
    check(layout.x === 0 && layout.y === 0 && layout.panelHeight === size.height && layout.panelWidth <= size.width - 24, `Panneau ancré et pleine hauteur ${size.width}×${size.height}`);
    check(!layout.overflow && layout.smallTargets === 0 && layout.closeSize.every((n) => n >= 48), `Dimensions et cibles tactiles ${size.width}px`);
    check(layout.font.includes("DM Sans") && layout.fontSize === "16px", `Navigation en DM Sans 16px ${size.width}px`);
    check(layout.active === "/" && layout.invalidLinks === 0, `Section active et destinations valides ${size.width}px`);
    check(await trigger.getAttribute("aria-controls") === "mobile-navigation" && await trigger.getAttribute("aria-expanded") === "true", "Déclencheur lié au panneau ouvert");
    check(await page.evaluate(() => document.activeElement.getAttribute("aria-label") === "Fermer le menu de navigation"), "Focus initial sur la fermeture");
    await page.keyboard.press("Shift+Tab");
    check(await page.evaluate(() => document.activeElement.getAttribute("href") === "/#contact"), "Boucle Maj+Tab vers le dernier lien");
    await page.keyboard.press("Tab");
    check(await close.evaluate((el) => el === document.activeElement), "Boucle Tab vers la fermeture");
    await dialog.locator(".mobile-navigation-body").evaluate((el) => { el.scrollTop = el.scrollHeight; });
    check(await close.evaluate((el) => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }), "Fermeture visible même après défilement interne");
    await dialog.locator(".mobile-navigation-body").evaluate((el) => { el.scrollTop = 0; });
    await close.evaluate((el) => el.blur());
    await audit(`navigation ${size.width}×${size.height}`);
    await page.screenshot({ path: `output/playwright/mobile-navigation-${size.width}.png` });
    await page.keyboard.press("Escape");
    await closed();
    check(await trigger.evaluate((el) => el === document.activeElement), "Échap restitue le focus au déclencheur");
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin);
  // Native fragment links retain browser history and focus the destination.
  // Cross-page menu links are covered in catalogue-qa.js.
  for (const [name, hash] of [["Nos formules", "#formules"], ["Notre histoire", "#histoire"], ["Contact", "#contact"]]) {
    await open();
    await dialog.getByRole("link", { name, exact: true }).click();
    await closed();
    await page.waitForFunction((id) => document.activeElement.id === id, hash.slice(1));
    check(new URL(page.url()).hash === hash, `Lien ${name} : URL et focus à destination`);
    await page.waitForFunction(() => {
      const el = document.activeElement;
      const root = document.documentElement;
      const padding = parseFloat(getComputedStyle(root).scrollPaddingTop);
      const target = Math.max(0, Math.min(root.scrollHeight - innerHeight, scrollY + el.getBoundingClientRect().top - padding));
      return Math.abs(scrollY - target) < 2;
    });
    await open();
    check(await dialog.locator("[aria-current]").getAttribute("href") === `/${hash}`, `Section active après navigation vers ${name}`);
    await close.click();
    await closed();
  }
  await page.goBack();
  check(new URL(page.url()).hash === "#histoire", "Retour navigateur conserve l’historique des ancres");
  await page.goto(origin);
  await open();
  await page.mouse.click(380, 420);
  await closed();
  check(await trigger.evaluate((el) => el === document.activeElement), "Clic sur le voile ferme et restitue le focus");

  await open();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await closed();
  check(await trigger.isHidden(), "Déclencheur masqué sur ordinateur");
  check(await page.getByRole("navigation", { name: "Navigation principale" }).isVisible(), "Navigation desktop disponible après redimensionnement");
  await audit("accueil desktop 1440px");
  await page.screenshot({ path: "output/playwright/mobile-navigation-desktop-1440.png" });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open();
  check(await dialog.evaluate((el) => getComputedStyle(el).transitionDuration === "0s" && getComputedStyle(el).animationName === "none"), "Mouvement réduit respecté");
  await close.click();
  await closed();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
  await open();
  check(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth && el.querySelector(".mobile-navigation-body").scrollWidth <= el.querySelector(".mobile-navigation-body").clientWidth), "Texte agrandi à 200% sans débordement horizontal du panneau");
  await dialog.getByRole("link", { name: "Contact", exact: true }).scrollIntoViewIfNeeded();
  check(await close.evaluate((el) => el.getBoundingClientRect().top >= 0), "Fermeture accessible avec texte agrandi");
  await audit("navigation texte 200%");
  await page.screenshot({ path: "output/playwright/mobile-navigation-text-200.png" });
  await close.click();
  await closed();
  await page.evaluate(() => { document.documentElement.style.fontSize = ""; });

  // The shared Dialog must still support the demo cart and information panels.
  await page.getByRole("button", { name: "Ajouter Thiéboudienne au panier démo", exact: true }).click();
  await page.getByRole("button", { name: "Ouvrir le panier démo, 1 article", exact: true }).first().click();
  const cart = page.getByRole("dialog", { name: "Votre panier démo" });
  check((await cart.locator(".cart-total").innerText()).replace(/\s/g, " ").includes("2 500 FCFA"), "Panier démo : total conservé");
  await audit("panier après navigation");
  await page.keyboard.press("Escape");
  await cart.waitFor({ state: "hidden" });
  await page.getByRole("navigation", { name: "Navigation rapide" }).getByRole("button", { name: "Compte client — prochainement" }).click();
  const info = page.getByRole("dialog", { name: "Un espace pour vous, bientôt" });
  check((await info.innerText()).includes("prochaine phase"), "Fenêtre d’information conservée");
  await audit("information après navigation");
  await info.getByRole("button", { name: "J’ai compris" }).click();
  await info.waitFor({ state: "hidden" });
  check(results.errors.length === 0, `Aucune erreur console ou réseau : ${JSON.stringify(results.errors)}`);
  return results;
}
