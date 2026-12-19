const{test,expect} = require ('@playwright/test')

test('Confirmation Alert', async({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts?utm_source=chatgpt.com")

    //Enable the dialog handling
    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('confirm')
        expect(dialog.message()).toContain('I am a JS Confirm')
        await dialog.accept();  //close by using OK button
        //await dialog.dismiss(); //close by usign cancel button
    })

    await page.click("button[onclick='jsConfirm()']")
    await expect(page.locator('#result')).toHaveText('You clicked: Ok')

    await page.waitForTimeout(5000);

});