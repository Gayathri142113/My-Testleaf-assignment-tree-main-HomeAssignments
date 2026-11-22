import {test} from "@playwright/test"

 test('learn css selectors',async ({page}) => {
    
 await page.goto('https://leaftaps.com/opentaps/control/main')

 await page.locator('input[id="username"]').fill('democsr2')

 await page.locator('#password').fill('crmsfa')

 await page.locator('.decorativeSubmit').click()


 })