import {test, expect} from "@playwright/test"
test.use({

storageState:'Data/sflogin.json'

})

test('File Upload',async ({page}) => {

await page.goto("https://orgfarm-1312f3e307-dev-ed.develop.lightning.force.com/lightning/page/home")

//await page.getByRole('button',{name:'App Launcher'}).click()
await page.locator('//button[@title="App Launcher"]').click()
//await page.waitForTimeout(2000)
await page.locator('//button[text()="View All"]').click()
await page.waitForTimeout(20000)
await page.getByPlaceholder("Search apps or items...").fill("Accounts")
await page.getByPlaceholder("Search apps or items...").press('Enter')
//await page.waitForTimeout(30000)
await page.getByRole('link', { name: 'Accounts', exact: true }).click()
//await page.waitForTimeout(10000)
await page.getByRole('button', { name: 'New' }).click()
await page.getByRole('textbox', { name: 'Account Name' }).fill('TestLeaf')
await page.getByRole('combobox', { name: 'Rating' }).click()
await page.getByRole('option', { name: 'Warm' }).click();
await page.getByRole('combobox', { name: 'Type' }).click()
await page.getByRole('option', { name: 'Prospect' }).click();
await page.getByRole('combobox', { name: 'Ownership' }).click()
await page.getByRole('option', { name: 'Public' }).click();
page.on('dialog', async (dialog) => {
    dialog.accept()
})
await page.getByRole('button', {  name: 'Save', exact: true }).click()
//await expect (page.getByRole('link',{ name: 'TestLeaf' })).toHaveText('Account TestLeaf was created.')
await expect (page.locator('//a[@class="forceActionLink"]')).toHaveText('Account TestLeaf was created.')

})                                                                                        