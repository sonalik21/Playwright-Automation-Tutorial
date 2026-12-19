const{test,expect} = require ('@playwright/test')

test('NestedFrames', async({page}) =>{

    //Step1 - Open URL
    await page.goto("https://play1.automationcamp.ir/frames.html")

    //Step2 - Switch to parent frame 
    const parentFrame = await page.frame("frame1")
    
    //verify parent frame text
    await expect(parentFrame.locator("//h3[normalize-space()='Switch to the frames above and click the buttons.']")).toBeVisible()

    //switch to child frame
    const childFrame = await parentFrame.frameLocator("//iframe[@id='frame2']")
    await childFrame.locator("//button[@id='click_me_2']").click()


})