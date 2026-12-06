import {test, expect} from "@playwright/test"
test.use({

storageState:'Data/sflogin.json'

})

test('Create Individuals',async ({page}) => {

await page.goto("https://orgfarm-1312f3e307-dev-ed.develop.lightning.force.com/lightning/page/home")

//await page.getByRole('button',{name:'App Launcher'}).click()
await page.locator('//button[@title="App Launcher"]').click()
//await page.waitForTimeout(2000)
await page.locator('//button[text()="View All"]').click()
await page.waitForTimeout(20000)
//await page.locator('(//span[text()="Individuals"])[1]').click()
await page.getByRole('link',{name:'Individuals'}).click()
await page.getByRole('button',{name:'New'}).click()
//await page.locator('//input[@id="135:2024;a"]').fill('Keerthi')
await page.getByRole('textbox',{name:'Last Name'}).fill('Keerthi')
page.on('dialog', async (dialog) => {
    dialog.accept()
})
await page.getByRole('button',{name:'Save', exact: true}).click()
await expect (page.locator('//span[@class="toastMessage slds-text-heading--small forceActionsText"]')).toContainText(" was created.")
})