// Pass a Jekyll output directory. Requires Playwright and Chromium.
const {chromium}=require(require.resolve('playwright',{paths:[process.argv[2],__dirname]}))
const assert=require('node:assert/strict')
const path=require('node:path')
async function test(){
  const browser=await chromium.launch()
  try{
    const page=await browser.newPage()
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.route('**/*',route=>{
      const url=new URL(route.request().url())
      if(url.hostname!=='localhost') return route.abort()
      return route.fulfill({path:path.join(process.argv[2],url.pathname)})
    })
    await page.goto('http://localhost/index.html')
    const motion=page.locator('#plate-motion')
    await motion.scrollIntoViewIfNeeded()
    const edge=page.locator('#surface path').first()
    const still=async()=>{
      const before=await edge.getAttribute('d')
      await page.evaluate(()=>new Promise(resolve=>{
        let frames=8
        function step(){if(--frames) requestAnimationFrame(step); else resolve()}
        requestAnimationFrame(step)
      }))
      assert.equal(await edge.getAttribute('d'),before)
    }
    const moving=async()=>page.waitForFunction(d=>document.querySelector('#surface path').getAttribute('d')!==d,
      await edge.getAttribute('d'))
    await moving()
    await motion.click()
    await still()
    await page.locator('#mode').press('End')
    assert.equal(await page.locator('#mode + output').innerText(),'08')
    await motion.click()
    await moving()
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.waitForFunction(()=>document.querySelector('#plate-motion').textContent==='Play')
    await still()
    await page.emulateMedia({reducedMotion:'no-preference'})
    await page.goto('http://localhost/tech-tree/index.html')
    assert.equal(await page.locator('.guide h1').count(),1)
    for(const file of ['main','research']){
      assert.equal(await page.locator(`link[href="/assets/css/${file}.css"]`).count(),1)
    }
    const background=()=>page.locator('body').evaluate(n=>getComputedStyle(n).backgroundColor)
    const initial=await background()
    await page.click('#theme-toggle')
    await page.waitForFunction(old=>getComputedStyle(document.body).backgroundColor!==old,initial)
    assert.deepEqual(errors,[])
    assert.equal(await page.locator('.node').count(),28)
    assert.equal(await page.locator('.node b').first().innerText(),'ArrowSpace')
    const dates=await page.locator('.node[data-date]').evaluateAll(ns=>ns.map(n=>n.dataset.date))
    assert.equal(dates.length,27)
    assert.deepEqual(dates,[...dates].sort())
    const catalogue=await page.locator('article[data-date]').evaluateAll(ns=>ns.map(n=>n.dataset.date))
    assert.deepEqual(catalogue,[...dates].reverse())
    assert.equal(await page.locator('.node svg').count(),28)
    const positions=await page.locator('.node').evaluateAll(ns=>ns.map(n=>n.getBoundingClientRect().left))
    assert.ok(positions.every((x,i)=>!i || x>positions[i-1]))
    assert.equal(await page.locator('#viewport').evaluate(n=>getComputedStyle(n).borderTopWidth),'0px')
    await page.click('#later')
    await page.waitForFunction(()=>document.querySelector('#viewport').scrollLeft>0)
    await page.click('#reset')
    await page.locator('.node').first().click()
    assert.match(await page.locator('#detail button').innerText(),/Vibelang/)
    await page.locator('#detail button').click()
    assert.equal(await page.locator('#name').innerText(),'Vibelang')
    await page.keyboard.press('Escape')
    await page.selectOption('#filter','foundation')
    assert.equal(await page.locator('.node:visible').count(),28)
    await page.click('#plus')
    await page.click('#play')
    assert.equal(await page.locator('.active').count(),1)
    await page.click('#play')
    for(const width of [320,768,1024,1440]){
      await page.setViewportSize({width,height:780})
      assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth))
    }
    assert.deepEqual(errors,[])
  }finally{await browser.close()}
}
test()
