const{test,expect} = require ('@playwright/test')

test('Prompt Alert', async({page}) =>{
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts?utm_source=chatgpt.com")

    //Enable the dialog handling
    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('prompt')
        expect(dialog.message()).toContain('I am a JS prompt')

        await dialog.accept('John');  //close by using OK button
        
    })

    await page.click("button[onclick='jsPrompt()']")
    await expect(page.locator('#result')).toHaveText('You entered: John')
    await page.waitForTimeout(5000);

});