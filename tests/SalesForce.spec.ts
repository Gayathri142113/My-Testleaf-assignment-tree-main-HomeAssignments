import {test} from "@playwright/test"
test('learn css selectors',async ({page}) => {
    
 await page.goto('https://login.salesforce.com/?login=1')

 await page.locator('input[id="username"]').fill('dilipkumar.rajendran@testleaf.com')
 await page.locator('input[id="Login"]').click()

 await page.locator('#password').fill('TestLeaf@2025')
await page.locator('input[id="Login"]').click()
 //await page.locator('.slds-button slds-button--brand slds-button_stretch slds-m-bottom_x-small gid-button slds-m-top--small').click()
})