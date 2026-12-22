import {test} from "@playwright/test"

test('learn alerts with page.once',async ({page}) => {

await page.goto('https://www.leafground.com/alert.xhtml')
await page.waitForTimeout(20000)
     
page.on('dialog', async (dialog) => {

       // console.log(`Prompt message: ${dialog.message()}`)
       await page.waitForTimeout(20000)
     
        await dialog.accept("Playwright")
  
//dialog.accept()
        })
await page.locator('//button[@id="j_idt88:j_idt104"]').click()
       // await page.getByTestId('confirm_result').click()
})

