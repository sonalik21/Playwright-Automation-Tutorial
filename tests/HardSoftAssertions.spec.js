const{test,expect} = require ('@playwright/test');

test('HardAssertionsTest', async({page})=>{

    //open URL
    await page.goto('https://www.demoblaze.com/')

    //hard assertions
    //this statement will fail --STORE
    await expect.soft(page).toHaveTitle('STORE123');
    //this will execute
    await expect.soft(page).toHaveURL('https://www.demoblaze.com/');
    //this will execute
    await expect(page.locator('.navbar-brand')).toBeVisible();


})