const {test, expect} = require('@playwright/test'); 
const { only } = require('node:test');

test('FirstTestCase', async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.google.com/");
});


test('SecondTestCase', async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();   
    await page.goto("https://www.facebook.com/");
});

test('ThirdTestCase', async({page})=>{

    await page.goto("https://www.facebook.com/");
});

test('QAIndia', async({page})=>{

    await page.goto("https://www.theqaindia.com/practice_platform.html");
    console.log(await page.title());
    await expect(page).toHaveTitle("QA INDIA | Global Automation Practice Hub");

    await page.locator('#name').fill("Ram");
    await page.locator('#email').fill("abc@gmail.com");
    await page.pause();

});