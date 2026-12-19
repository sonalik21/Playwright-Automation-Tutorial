const {test, expect} = require('@playwright/test');

test('AssertionsTest', async({page})=>{

    //Open URL
    await page.goto('https://demo.automationtesting.in/Register.html')

    //1	toHaveURL()	Verify page URL
    await expect(page).toHaveURL('https://demo.automationtesting.in/Register.html')
    
    //2	toHaveTitle()	Verify page title
    await expect(page).toHaveTitle('Register')

    //3	toBeVisible()	Verify element visibility --  expect(locator).toBeVisible()
    const regText = await page.locator("//h1[normalize-space()='Automation Demo Site']")
    await expect(regText).toBeVisible()

    //4 await expect(locator).toBeEnabled();
    const searchBox = await page.locator("//textarea[@class='form-control ng-pristine ng-valid ng-touched']")
    expect(searchBox).toBeEnabled()

    //5 expect(locator).toBeChecked()
    const maleRadioBtn = await page.locator("//input[@value='Male']")
    await maleRadioBtn.click()
    await expect(maleRadioBtn).toBeChecked()

    //checkbox
    const cricketCheckBox = await page.locator('#checkbox1')
    await expect(cricketCheckBox).toBeChecked()

    //6. expect(locator).toHaveAttribute()
    await page.locator()
});