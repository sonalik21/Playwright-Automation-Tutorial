const{test,expect} = require('@playwright/test');

test.only('DragandDrop1',async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/drag_and_drop")

    const source = await page.locator('#column-a')
    const target = await page.locator('#column-b')

    //approach 1
    await source.hover()
    await page.mouse.down()

    await target.hover()
    await page.mouse.up()

})

test('DragandDrop2',async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/drag_and_drop")

    const source = await page.locator('#column-a')
    const target = await page.locator('#column-b')
   
    await source.dragTo(target)

})
