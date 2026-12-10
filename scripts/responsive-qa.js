// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- Playwright CLI expression.
async (page) => {
  const origin = new URL("/", page.url()).href;
  const result = { browser: page.context().browser().version(), checks: [], layouts: [], accessibility: [], errors: [] };
  const check = (condition, message) => { if (!condition) throw new Error(message); result.checks.push(message); };
  page.on("pageerror", e => result.errors.push(e.message));
  page.on("console", m => { if(m.type() === "error") result.errors.push(m.text()); });
  page.on("response", r => { if(r.status() >= 400) result.errors.push(`${r.status()} ${r.url()}`); });
  const settle = () => page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))));
  const audit = async name => {
    await settle();
    await page.addScriptTag({path:"node_modules/axe-core/axe.min.js"});
    const violations = await page.evaluate(async () => (await window.axe.run(document, {runOnly:{type:"tag",values:["wcag2a","wcag2aa","wcag21aa","wcag22aa"]}})).violations.map(v => ({id:v.id,targets:v.nodes.map(n => n.target)})));
    result.accessibility.push({name,violations});
    check(!violations.length, `${name} : axe ${JSON.stringify(violations)}`);
  };
  const cases = [
    {width:320,height:568}, {width:360,height:640}, {width:390,height:844}, {width:430,height:932},
    {width:600,height:900}, {width:640,height:900}, {width:767,height:1024}, {width:768,height:1024},
    {width:820,height:1180}, {width:1023,height:768}, {width:1024,height:768}, {width:1280,height:900},
    {width:1440,height:1000}, {width:1920,height:1080}, {width:667,height:375}, {width:844,height:390},
    {width:320,height:568,text:200}, {width:390,height:844,text:200}, {width:768,height:1024,text:200},
  ];
  for (const size of cases) {
    await page.setViewportSize({width:size.width,height:size.height});
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    if(size.text) await page.evaluate(() => { document.documentElement.style.fontSize="200%"; });
    await settle();
    const layout = await page.evaluate(() => {
      const visible = el => el.getClientRects().length && !el.closest("dialog:not([open])");
      const rect = el => { const r=el.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height}; };
      const overflow = [...document.querySelectorAll("main *,header *,footer *, .bottom-nav *")].filter(el => {
        if(!visible(el) || el.closest(".category-list") || ["img","svg","path","circle","rect"].includes(el.tagName.toLowerCase())) return false;
        const r=el.getBoundingClientRect(); return r.left < -1 || r.right > document.documentElement.clientWidth+1 || el.scrollWidth > el.clientWidth+2;
      }).map(el => ({tag:el.tagName,class:el.className,text:el.textContent.trim().slice(0,60)}));
      const targets = [...document.querySelectorAll("a,button,summary")].filter(el => visible(el) && !el.classList.contains("skip-link"));
      return {
        viewport:[innerWidth,innerHeight], client:document.documentElement.clientWidth, document:document.documentElement.scrollWidth, overflow,
        small:targets.filter(el => { const r=el.getBoundingClientRect(); return r.width<43.5 || r.height<43.5; }).map(el => el.textContent.trim()),
        clippedCategoryLabels:[...document.querySelectorAll(".category > span")].filter(el => el.scrollWidth > el.clientWidth+1).length,
        hero:rect(document.querySelector(".hero")), cta:rect(document.querySelector(".hero-actions .button")),
        nav:rect(document.querySelector(".bottom-nav")), reserved:parseFloat(getComputedStyle(document.body).paddingBottom),
        plan:rect(document.querySelector(".plan")), plans:rect(document.querySelector(".plans-grid")),
        sections:[...document.querySelectorAll("main section[id]")].map(el => el.id),
      };
    });
    result.layouts.push({...size,...layout});
    const label = `${size.width}×${size.height}${size.text ? " texte 200%" : ""}`;
    check(layout.document <= layout.client && !layout.overflow.length, `Aucun débordement ${label}: ${JSON.stringify(layout.overflow)}`);
    check(!layout.small.length, `Cibles tactiles >=44px ${label}: ${JSON.stringify(layout.small)}`);
    check(!layout.clippedCategoryLabels, `Catégories sans libellé tronqué ${label}`);
    check(layout.reserved+1 >= layout.nav.height, `Espace réservé sous la navigation ${label}`);
    check(layout.sections.join(",") === "accueil,histoire,menu,formules,contact", `Sections conservées ${label}`);
    if(!size.text && (size.width === 320 || size.height < 500)) {
      check(layout.cta.y+layout.cta.height <= layout.nav.y, `Action principale visible dès l’arrivée ${label}`);
    }
    if(size.width >= 640 && size.width < 1024) check(Math.abs(layout.plan.width-layout.plans.width) < 2, `Formules en rangées lisibles ${label}`);
    if([320,390,768,1024,1440,844].includes(size.width)) await audit(label);
    if([320,390,768,1440,844].includes(size.width)) {
      const suffix = `${size.width}${size.text ? "-text200" : size.height<500 ? "-landscape" : ""}`;
      await page.screenshot({path:`output/playwright/responsive-hero-${suffix}.png`});
      if(!size.text && [390,768,1440].includes(size.width)) {
        for(const img of await page.locator("main img, footer img").all()) { await img.scrollIntoViewIfNeeded(); await img.evaluate(el => el.decode()); }
        await page.evaluate(() => window.scrollTo({top:0,behavior:"instant"}));
        await page.screenshot({path:`output/playwright/responsive-home-${size.width}.png`,fullPage:true});
      }
    }
  }

  await page.setViewportSize({width:320,height:568});
  await page.goto(origin);
  const add = page.getByRole("button",{name:"Ajouter Thiéboudienne au panier démo",exact:true});
  await add.click();
  await add.click();
  const toast = page.getByRole("status").locator(".toast");
  const toastBounds = await toast.boundingBox();
  const navBounds = await page.getByRole("navigation",{name:"Navigation rapide"}).boundingBox();
  check(toastBounds.y+toastBounds.height <= navBounds.y, "Notification au-dessus de la navigation basse");
  await page.locator("header").getByRole("button",{name:"Ouvrir le panier démo, 2 articles",exact:true}).click();
  const cart = page.getByRole("dialog",{name:"Votre panier démo"});
  check((await cart.locator(".cart-total").innerText()).replace(/\s/g," ").includes("5 000 FCFA"), "Panier et total fonctionnels à 320px");
  check(await cart.evaluate(el => el.scrollWidth <= el.clientWidth), "Panier sans défilement horizontal à 320px");
  await audit("panier 320px");
  await page.keyboard.press("Escape");
  await cart.waitFor({state:"hidden"});
  const trigger = page.getByRole("button",{name:"Ouvrir la navigation",exact:true});
  const triggerBounds=await trigger.boundingBox();
  await page.mouse.click(triggerBounds.x+triggerBounds.width/2,triggerBounds.y+triggerBounds.height/2);
  const menu=page.getByRole("dialog",{name:"Menu de navigation"});
  await settle();
  await menu.getByRole("link",{name:"Nos formules",exact:true}).click();
  await menu.waitFor({state:"hidden"});
  await page.waitForFunction(() => document.activeElement.id === "formules");
  check(new URL(page.url()).hash === "#formules", "Navigation et focus vers les formules conservés");
  await page.getByRole("button",{name:"Découvrir le projet de formule",exact:true}).first().click();
  check(await page.getByRole("dialog").evaluate(el => el.scrollWidth <= el.clientWidth), "Fenêtre de formule adaptée au petit écran");
  await page.keyboard.press("Escape");
  await page.emulateMedia({reducedMotion:"reduce"});
  check(await page.locator(".hero-copy").evaluate(el => getComputedStyle(el).animationName === "none"), "Mouvement réduit conservé");
  await page.emulateMedia({reducedMotion:"no-preference"});
  check(!result.errors.length, `Aucune erreur console ou HTTP ${JSON.stringify(result.errors)}`);
  return result;
}
