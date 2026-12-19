const{test,expect} = require ('@playwright/test')

test('Simple Alert', async({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts?utm_source=chatgpt.com")

    //Enable the dialog handling
    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('alert')
        expect(dialog.message()).toContain('I am a JS Alert')
        await dialog.accept();
    })

    await page.click("button[onclick='jsAlert()']")
    await page.waitForTimeout(5000);

});