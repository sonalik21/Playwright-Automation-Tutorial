const{test,expect} = require('@playwright/test');

test('RadioButton Test',async({page})=>{

    await page.goto("https://demo.automationtesting.in/Register.html")

    //Radio buttons
    await page.locator("//input[@value='Male']").check();

    //male
    await expect(await page.locator("//input[@value='Male']")).toBeChecked();
    await expect(await page.locator("//input[@value='Male']").isChecked()).toBeTruthy();

    //female
    await expect(await page.locator("//input[@value='FeMale']").isChecked()).toBeFalsy(); 

})