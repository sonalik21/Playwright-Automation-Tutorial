const{test,expect} = require('@playwright/test');

test('MouseDouble Click', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    
    const copybutton = await page.locator("//button[normalize-space()='Copy Text']")
    
    //double click
    await copybutton.dblclick()

    const fiedl2 = page.locator('#field2')
    await expect(fiedl2).toHaveValue('Hello World!')

})