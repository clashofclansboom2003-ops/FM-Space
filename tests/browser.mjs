import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {chromium} from 'playwright-core';

const require = createRequire(import.meta.url);
const origin = process.env.FM_TEST_URL ?? 'http://127.0.0.1:3000';
const screenshots = process.env.FM_SCREENSHOTS;
if (screenshots) await mkdir(screenshots,{recursive:true});
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH ?? '/usr/bin/chromium'});
async function verify(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Viewport overflow');
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const result = await page.evaluate(() => window.axe.run({runOnly:['wcag2a','wcag2aa','wcag21aa']}));
  assert.deepEqual(result.violations.map(({id,nodes}) => ({id, nodes:nodes.map(node => node.target)})),[]);
}
try {
  for (const dimensions of [
    {name:'phone',width:390,height:844},
    {name:'ipad-portrait',width:820,height:1180},
    {name:'ipad-landscape',width:1180,height:820},
  ]) {
    const {name,width,height}=dimensions;
    const context=await browser.newContext({viewport:{width,height},hasTouch:true});
    const page=await context.newPage();
    const home = await page.goto(origin+'/?edition=pc');
    assert.match(home.headers()['x-robots-tag'],/noindex/);
    await page.getByRole('heading',{name:'Player directory'}).waitFor();
    if (screenshots && name !== 'ipad-landscape') await page.screenshot({path:`${screenshots}/${name}-search.png`});
    await verify(page);
    const field=page.getByRole('textbox',{name:'Player name'});
    await field.focus();
    assert.ok(await field.evaluate(element => element.matches(':focus-visible')));
    await page.keyboard.type('ines navarro');
    await page.getByText('Results for', {exact:false}).waitFor();
    assert.equal(await page.getByRole('link',{name:/Inés Navarro/}).count(),2);
    await field.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement?.textContent),'Search');
    await page.getByRole('link',{name:/Inés Navarro Campo Verde/}).click();
    await page.getByRole('heading',{name:'Inés Navarro'}).waitFor();
    await page.getByText('100% weighted coverage').waitFor();
    await page.getByText('Rating details',{exact:true}).focus();
    await page.keyboard.press('Enter');
    await page.getByRole('heading',{name:'Highest-weighted factors'}).waitFor();
    await verify(page);
    if (screenshots && name !== 'ipad-landscape') await page.screenshot({path:`${screenshots}/${name}-profile.png`});
    await page.goBack();
    await page.getByRole('link',{name:/Inés Navarro Campo Verde/}).waitFor();
    assert.equal(await page.getByRole('textbox').inputValue(),'ines navarro');
    await page.getByRole('link',{name:'Touch',exact:true}).click();
    await page.waitForURL(/edition=touch/);
    await page.getByRole('link',{name:/Inés Navarro Campo Verde/}).waitFor();
    assert.equal(await page.getByRole('link',{name:/Inés Navarro/}).count(),1);
    await page.getByRole('link',{name:/Inés Navarro Campo Verde/}).click();
    await page.getByText('90% weighted coverage').waitFor();
    await page.getByText('Media descriptions',{exact:true}).click();
    await page.getByText('Media descriptions are unavailable in this snapshot.').waitFor();
    await page.getByRole('link',{name:/View PC profile/}).click();
    await page.waitForURL(/players\/pc\/demo-1\/navarro-01/);
    await page.getByRole('link',{name:'Striker',exact:true}).click();
    await page.getByText('100% weighted coverage').waitFor();
    await page.goto(origin);
    await page.getByRole('link',{name:'Touch',exact:true}).waitFor();
    assert.equal(await page.getByRole('link',{name:'Touch',exact:true}).getAttribute('aria-current'),'page');
    assert.equal((await page.goto(origin+'/players/pc/demo-1/touch-navarro')).status(),404);
    assert.equal((await page.goto(origin+'/players/pc/demo-0/navarro-01')).status(),404);
    assert.equal((await page.goto(origin+'/players/%2E%2E/demo-1/nope')).status(),404);
    await page.goto(origin+'/?edition=touch&q=mateo');
    await page.getByText('No matching players.',{exact:false}).waitFor();
    await page.goto(origin+'/?edition=touch&q=okafor');
    await page.getByRole('link',{name:/Nia Okafor/}).click();
    await page.getByText('Insufficient data',{exact:true}).waitFor();
    await page.getByText('Essential fields missing: Handling.',{exact:false}).waitFor();
    console.log(name+': search, Back, preference, mapping, rating, 404, missing data, keyboard and axe passed');
    await context.close();
  }
  const tablet=await browser.newPage({viewport:{width:1280,height:960},reducedMotion:'no-preference'});
  await tablet.goto(origin+'/?edition=pc');
  assert.ok((await tablet.locator('.results').boundingBox()).width<=920);
  const movie=tablet.locator('.stadium video');
  await tablet.waitForFunction(()=>document.querySelector('.stadium video').currentTime>0);
  assert.equal(await movie.evaluate(video=>video.loop),false);
  await movie.evaluate(video=>{video.currentTime=video.duration-0.25;});
  const replay=tablet.getByRole('button',{name:'Replay stadium video'});
  await replay.waitFor();
  assert.ok(await movie.evaluate(video=>video.ended && video.paused));
  await replay.click();
  await tablet.waitForFunction(()=>document.querySelector('.stadium video').currentTime<2);
  await tablet.getByRole('link',{name:/Abena Mensah/}).click();
  const values=tablet.locator('.charts ol b');
  await values.first().waitFor();
  const ends=await values.evaluateAll(nodes=>nodes.map(node=>node.getBoundingClientRect().right));
  assert.ok(ends.length>1 && Math.max(...ends)-Math.min(...ends)<1,'Radar scores must align');
  await tablet.close();
  console.log('Compact directory, single-play video, replay and aligned radar scores passed');

  const context=await browser.newContext({javaScriptEnabled:false});
  const page=await context.newPage();
  await page.goto(origin+'/?edition=pc');
  await page.getByRole('textbox').fill("mat d'alba");
  await page.getByRole('button',{name:'Search'}).click();
  await page.getByRole('link',{name:/Mateo D’Alba/}).waitFor();
  await page.goto(origin+'/?edition=pc&page=2');
  await page.getByRole('navigation',{name:'Results pages'}).getByText('Page 2').waitFor();
  const robots = await context.request.get(origin+'/robots.txt');
  assert.match(await robots.text(),/Disallow: \//);
  assert.equal((await context.request.get(origin+'/sitemap.xml')).status(),404);
  for (const info of ['about','sources','methodology','privacy','corrections']) {
    assert.equal((await page.goto(origin+'/'+info)).status(),200);
    await page.getByRole('heading',{level:1}).waitFor();
  }
  console.log('No-JavaScript search, pagination, robots, sitemap and information routes passed');
} finally {
  await browser.close();
}
