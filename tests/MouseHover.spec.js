const{test,expect} = require('@playwright/test');

test('Mouse Hover', async({page})=>{

    await page.goto("https://www.amazon.com/gp/css/homepage.html?ref_=nav_AccountFlyout_ya");
    
    const accountLinks = await page.locator("//span[@class='nav-line-2 ']");
    const createList = await page.locator("//span[normalize-space()='Create a List']");

    //mouse hover
    await accountLinks.hover();
    await createList.hover();
    
})