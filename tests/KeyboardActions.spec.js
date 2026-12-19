const{test,expect} = require ('@playwright/test')

test('KeyboardActions', async({page}) =>{

//    await page.goto("https://www.amazon.com/")
//    await page.getByPlaceholder("Search Amazon").focus()

//    await page.keyboard.type('Laptop')
//    //await page.keyboard.press('Enter')

//    //Control+A
//    await page.keyboard.press('Control+A')

   //page.waitForTimeout(3000)
    await page.goto("https://qaplayground.com/practice/forms")
    await page.getByPlaceholder("you@example.com").focus()
    await page.keyboard.type("Playwright Automation")

    await page.keyboard.press('Control+A')
    await page.waitForTimeout(3000)
    await page.keyboard.press('Control+C')
    await page.waitForTimeout(3000)
    await page.locator("#login-password").focus()
    await page.keyboard.press('Control+V')
    await page.waitForTimeout(3000)

    //Down and UP
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')


})