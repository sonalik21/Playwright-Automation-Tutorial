const{test,expect} = require('@playwright/test');

test('Single Upload',async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/upload")

    const fileUplaod = await page.locator('#file-upload')
    fileUplaod.setInputFiles('tests/uploadFiles/test1.pdf')

})