const{test,expect} = require('@playwright/test');

test('Page Screenshot', async({page})=>{

    await page.goto("https://qaplayground.com/");
    await page.screenshot({ path:'tests/screenshots/'+Date.now()+'HomePage.png'})  
})

test('Fullpage Screenshot', async({page})=>{
    
    await page.goto("https://qaplayground.com/");
    await  page.screenshot({path:'tests/screenshots/'+Date.now()+'FullPage.png',fullPage:true})
})

test.only('Element Screenshot', async({page})=>{
    
    await page.goto("https://qaplayground.com/");
    await page.locator('.nav-module__Efbrta__name')
    .screenshot({path:'tests/screenshots/'+Date.now()+'logo.png'})
})

    