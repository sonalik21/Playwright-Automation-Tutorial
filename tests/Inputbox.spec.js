const{test,expect} = require('@playwright/test');

test('InputboxTest',async({page})=>{

    await page.goto("https://demo.automationtesting.in/Register.html")

    //Inputbox - Firstname
    await expect(await page.locator("//input[@placeholder='First Name']")).toBeVisible();
    await expect(await page.locator("//input[@placeholder='First Name']")).toBeEmpty();
    await expect(await page.locator("//input[@placeholder='First Name']")).toBeEditable();

    //await page.locator("//input[@placeholder='First Name']").fill("John");
    await page.fill("//input[@placeholder='First Name']","John");

})