/* Run through: playwright-cli -s=goudia run-code --filename scripts/browser-qa.js */
// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- Playwright CLI evaluates this function expression.
async (page) => {
  const origin = new URL("/", page.url()).href;
  const results = {
    browser: page.context().browser().version(),
    layouts: [],
    checks: [],
    accessibility: [],
    consoleErrors: [],
    consoleWarnings: [],
    failedResponses: [],
  };
  const check = (condition, name) => {
    if (!condition) throw new Error(name);
    results.checks.push(name);
  };
  page.on("pageerror", (error) => results.consoleErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") results.consoleErrors.push(message.text());
    if (message.type() === "warning")
      results.consoleWarnings.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      results.failedResponses.push({
        url: response.url(),
        status: response.status(),
      });
  });
  const audit = async (name) => {
    await page.evaluate(() => Promise.all(document.getAnimations().map((animation) => animation.finished.catch(() => {}))));
    await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
    const violations = await page.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
          },
        })
      ).violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        targets: v.nodes.map((n) => n.target),
      })),
    );
    results.accessibility.push({ name, violations });
    check(violations.length === 0, `Axe WCAG A/AA : ${name} ${JSON.stringify(violations)}`);
  };

  for (const width of [320, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 });
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    // Scroll through all images so lazy loading is complete before a full-page capture.
    for (const image of await page.locator("main img, footer img").all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((el) => el.decode());
    }
    await page.evaluate(() => {
      document.querySelector(".category-list").scrollLeft = 0;
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .map((animation) => animation.finished.catch(() => {})),
      ),
    );
    const layout = await page.evaluate(() => {
      const interactive = [
        ...document.querySelectorAll("a,button,summary"),
      ].filter(
        (el) =>
          el.getClientRects().length &&
          !el.closest("dialog:not([open])") &&
          !el.classList.contains("skip-link"),
      );
      return {
        viewport: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        brokenImages: [...document.images]
          .filter((el) => !el.closest("dialog:not([open])"))
          .filter((el) => !el.complete || !el.naturalWidth)
          .map((el) => el.src),
        brokenAnchors: [...document.querySelectorAll('a[href^="#"]')]
          .filter(
            (el) => !document.getElementById(el.getAttribute("href").slice(1)),
          )
          .map((el) => el.getAttribute("href")),
        smallTargets: interactive
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width < 43.5 || r.height < 43.5;
          })
          .map((el) => ({
            text: el.textContent.trim(),
            width: el.getBoundingClientRect().width,
            height: el.getBoundingClientRect().height,
          })),
        headingCount: document.querySelectorAll("h1").length,
        font: getComputedStyle(document.querySelector("h1")).fontFamily,
        externalResources: performance
          .getEntriesByType("resource")
          .filter((r) => !r.name.startsWith(location.origin))
          .map((r) => r.name),
      };
    });
    results.layouts.push(layout);
    check(
      layout.documentWidth <= layout.clientWidth,
      `Aucun débordement à ${width}px`,
    );
    check(layout.brokenImages.length === 0, `Images chargées à ${width}px`);
    check(layout.brokenAnchors.length === 0, `Ancres valides à ${width}px`);
    check(
      layout.smallTargets.length === 0,
      `Cibles >= 44px à ${width}px : ${JSON.stringify(layout.smallTargets)}`,
    );
    check(layout.headingCount === 1, `Un seul h1 à ${width}px`);
    check(
      layout.externalResources.length === 0,
      `Aucune ressource externe à ${width}px`,
    );
    await audit(`accueil ${width}px`);
    await page.screenshot({
      path: `output/playwright/redesign-home-${width}.png`,
      fullPage: true,
    });
    if ([390, 768, 1440].includes(width))
      await page.screenshot({ path: `output/playwright/redesign-hero-${width}.png` });
  }

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(origin);
  await page.keyboard.press("Tab");
  check(await page.evaluate(() => document.activeElement.classList.contains("skip-link")), "Lien d'évitement premier au clavier");
  await page.keyboard.press("Enter");
  check(await page.evaluate(() => document.activeElement.id === "contenu"), "Lien d'évitement transfère le focus au contenu");
  await page
    .getByRole("button", {
      name: "Ajouter Thiéboudienne au panier démo",
      exact: true,
    })
    .click();
  check(
    (await page.getByRole("status").innerText()).includes(
      "Thiéboudienne ajouté",
    ),
    "Feedback d'ajout annoncé",
  );
  for (let i = 0; i < 3; i++)
    await page
      .getByRole("button", {
        name: "Ajouter Yassa poulet au panier démo",
        exact: true,
      })
      .click();
  check(
    await page
      .getByRole("button", {
        name: "Yassa poulet : limite démo atteinte",
        exact: true,
      })
      .isDisabled(),
    "Limite démo respectée",
  );
  check(
    await page
      .getByRole("button", { name: "Mafé : épuisé", exact: true })
      .isDisabled(),
    "Plat épuisé non commandable",
  );
  await page
    .getByRole("button", {
      name: "Ouvrir le panier démo, 4 articles",
      exact: true,
    })
    .first()
    .click();
  const dialog = page.getByRole("dialog");
  check(
    (await dialog.locator(".cart-total").innerText())
      .replace(/\s/g, " ")
      .includes("11 500 FCFA"),
    "Total panier 11 500 FCFA",
  );
  await audit("panier desktop rempli");
  await page.screenshot({ path: "output/playwright/redesign-cart-1440.png" });
  await dialog
    .getByRole("button", { name: "Retirer une portion de Yassa poulet" })
    .click();
  check(
    (await dialog.locator(".cart-total").innerText())
      .replace(/\s/g, " ")
      .includes("8 500 FCFA"),
    "Retrait et total synchronisés",
  );
  await dialog
    .getByRole("button", { name: "Supprimer Thiéboudienne du panier" })
    .click();
  check(
    (await dialog.locator(".cart-total").innerText())
      .replace(/\s/g, " ")
      .includes("6 000 FCFA"),
    "Suppression et total synchronisés",
  );
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    check(
      await page.evaluate(() => !!document.activeElement.closest("dialog")),
      `Focus contenu dans le dialogue ${i + 1}`,
    );
  }
  await page.keyboard.press("Escape");
  check(await dialog.isHidden(), "Échap ferme le panier");
  check(
    await page.evaluate(() =>
      document.activeElement.classList.contains("cart-trigger"),
    ),
    "Focus rendu au déclencheur",
  );
  await page
    .getByRole("button", {
      name: "Ouvrir le panier démo, 2 articles",
      exact: true,
    })
    .first()
    .click();
  await dialog
    .getByRole("button", { name: "Vider le panier", exact: true })
    .click();
  check(
    (await dialog.innerText()).includes("Une envie de saveurs"),
    "État vide accessible",
  );
  await audit("panier vide");
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", {
      name: "Ajouter Thiéboudienne au panier démo",
      exact: true,
    })
    .click();
  await page.reload();
  check(
    await page
      .getByRole("button", {
        name: "Ouvrir le panier démo, 0 article",
        exact: true,
      })
      .first()
      .isVisible(),
    "Panier réinitialisé au rechargement",
  );

  await page.setViewportSize({ width: 390, height: 844 });
  await page
    .getByRole("button", { name: "Ouvrir la navigation", exact: true })
    .click();
  await dialog.locator("img").evaluate((image) => image.decode());
  await audit("navigation mobile ouverte");
  await page.screenshot({ path: "output/playwright/redesign-navigation-390.png" });
  await dialog.getByRole("link", { name: "Le menu", exact: true }).click();
  await dialog.waitFor({ state: "hidden" });
  await page.waitForURL(new URL("menu", origin).href);
  check(
    (await dialog.isHidden()) && new URL(page.url()).pathname === "/menu",
    "Navigation mobile vers le menu",
  );
  await page
    .getByRole("button", {
      name: "Ajouter Thiéboudienne au panier démo",
      exact: true,
    })
    .click();
  await page
    .locator("header")
    .getByRole("button", {
      name: "Ouvrir le panier démo, 1 article",
      exact: true,
    })
    .click();
  await audit("panier mobile rempli");
  await page.screenshot({ path: "output/playwright/redesign-cart-390.png" });
  const bounds = await dialog.boundingBox();
  check(
    bounds.width <= 390 && bounds.height <= 844,
    "Panier adapté au viewport mobile",
  );
  await page.keyboard.press("Escape");
  await page
    .getByRole("navigation", { name: "Navigation rapide" })
    .getByRole("button", { name: "Compte client — prochainement" })
    .click();
  check(
    (await dialog.innerText()).includes("prochaine phase"),
    "Compte annoncé comme futur",
  );
  await audit("information compte");
  await dialog.getByRole("button", { name: "J’ai compris" }).click();
  await dialog.waitFor({ state: "hidden" });
  await page.goto(origin);
  await page
    .getByRole("link", { name: "Grillades Explorer le menu", exact: true })
    .click();
  await page.locator(".catalogue-grid").waitFor();
  check(
    new URL(page.url()).searchParams.get("categorie") === "grillades" && await page.locator(".catalogue-grid article").count() === 1,
    "Catégorie reliée au catalogue filtré",
  );
  await page.goto(origin);
  await page
    .getByRole("button", {
      name: "Découvrir le projet de formule",
      exact: true,
    })
    .first()
    .click();
  check(
    (await dialog.innerText()).includes("Aucune souscription"),
    "Formule sans souscription",
  );
  await page.keyboard.press("Escape");
  await page
    .getByRole("button", {
      name: "Mentions légales — à compléter",
      exact: true,
    })
    .click();
  check(
    (await dialog.innerText()).includes("ne collecte aucune donnée client"),
    "Informations légales provisoires explicites",
  );
  await page.keyboard.press("Escape");
  await page.locator("summary").click();
  check(
    await page.locator("details").evaluate((el) => el.open),
    "Récit complémentaire dépliable",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  const motion = await page.evaluate(() => ({
    animation: getComputedStyle(document.querySelector(".hero-copy"))
      .animationName,
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    transition: getComputedStyle(document.querySelector(".hero-image img"))
      .transitionDuration,
  }));
  check(
    motion.animation === "none" &&
      motion.scroll === "auto" &&
      motion.transition === "0s",
    "Préférence de mouvement réduit respectée",
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  check(results.consoleErrors.length === 0, "Aucune erreur console");
  check(
    results.failedResponses.length === 0,
    "Aucune réponse réseau en erreur",
  );
  return results;
}
