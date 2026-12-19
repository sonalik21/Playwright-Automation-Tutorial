const{test,expect} = require('@playwright/test');

test('Page Screenshot', async({page})=>{

    await page.goto("https://qaplayground.com/bank/login");
    
    await page.fill('#login-username','standard_user');
    await page.fill('#login-password','bank_sauce');

    await page.locator("//button[normalize-space()='Sign In']").click();
})