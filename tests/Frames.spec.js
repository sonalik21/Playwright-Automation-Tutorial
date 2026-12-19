const{test,expect} = require ('@playwright/test')
const { url } = require('node:inspector')

test('Frames', async({page}) =>{
    
    await page.goto("https://play1.automationcamp.ir/frames.html")

    //Total frames
   const allframes = await page.frames()
   console.log("Number of frames:", allframes.length) 


   //Approach 1 - Using name or URL of frame
    //const frame1=await page.frame('name')
    // const frame1=await page.frame({url:'https://play1.automationcamp.ir/frame1.html'})
    // await frame1.click("#click_me_1")

    //Approach 2 -  Frame locator
    const frame1 = await page.frameLocator("//iframe[@id='frame1']")
    await frame1.locator("#click_me_1").click()

    await page.waitForTimeout(3000)

})
