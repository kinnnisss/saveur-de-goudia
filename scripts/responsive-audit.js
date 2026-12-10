// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- Playwright CLI expression.
async (page) => {
  const origin = new URL("/", page.url()).href;
  const results = [];
  for (const size of [{width:320,height:568},{width:390,height:844},{width:600,height:900},{width:768,height:1024},{width:1024,height:768},{width:1440,height:1000},{width:667,height:375},{width:844,height:390},{width:390,height:844,text:200}]) {
    await page.setViewportSize({width:size.width,height:size.height});
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    if(size.text) await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
    await page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))));
    const layout = await page.evaluate(() => {
      const visible = el => el.getClientRects().length && !el.closest("dialog:not([open])");
      const rect = el => { const r=el.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height}; };
      const overflow = [...document.querySelectorAll("main *,header *,footer *, .bottom-nav *")].filter(el => {
        if(!visible(el) || el.closest(".category-list") || ["IMG","SVG","path","circle","rect"].includes(el.tagName)) return false;
        const r=el.getBoundingClientRect(); return r.left < -1 || r.right > document.documentElement.clientWidth+1 || el.scrollWidth > el.clientWidth+2;
      }).map(el => ({tag:el.tagName,class:el.className,text:el.textContent.trim().slice(0,55),...rect(el),scroll:el.scrollWidth}));
      return {viewport:[innerWidth,innerHeight],document:document.documentElement.scrollWidth,overflow,hero:rect(document.querySelector(".hero")),cta:rect(document.querySelector(".hero-actions .button")),plan:rect(document.querySelector(".plan")),header:rect(document.querySelector(".site-header")),bottom:rect(document.querySelector(".bottom-nav"))};
    });
    results.push({...size,...layout});
    await page.screenshot({path:`output/playwright/responsive-after-${size.width}${size.text ? "-text200" : size.height<500 ? "-landscape" : ""}.png`});
  }
  return results;
}
