import {test, expect} from "@playwright/test"
test.use({

storageState:'Data/sflogin.json'

})

test('Edit Individuals',async ({page}) => {

await page.goto("https://orgfarm-1312f3e307-dev-ed.develop.lightning.force.com/lightning/page/home")

//await page.getByRole('button',{name:'App Launcher'}).click()
await page.locator('//button[@title="App Launcher"]').click()
await page.waitForTimeout(2000)
await page.locator('//button[text()="View All"]').click()
await page.waitForTimeout(20000)
await page.getByRole('link',{name:'Individuals'}).click()
await page.locator('//input[@name="Individual-search-input"]').click()
await page.locator('//input[@name="Individual-search-input"]').fill("kalyani")
//await page.locator('svg').filter({ has: page.locator('class', { hasText: 'slds-input__icon slds-input__icon_left slds-icon-text-default' }) }).click();
await page.locator('//input[@name="Individual-search-input"]').press('Enter')
await page.locator('//input[@name="Individual-search-input"]').blur()
//await page.getByRole('button',{name:'Show more actions'}).click()
//await page.locator('//a[@class="slds-button slds-button--icon-x-small slds-button--icon-border-filled"]').click()
//await page.locator('(//span[@class="slds-assistive-text"])[48]').click()
//await page.locator('//a[@class="slds-button slds-button--icon-x-small slds-button--icon-border-filled"]').selectOption("Edit")
//await page.getByRole('button',{name:'Show more actions'}).selectOption("Edit")
await page.getByRole('link',{name:'Maragatha Kalyani'}).click()
//await page.getByRole('button',{name:'Edit'}).click()
await page.locator('(//a[@title="Edit"])[1]').click()
//await page.getByLabel('Salutation').click()
//await page.locator('(//a[@class="select"])[1]').click()
//await page.getByRole('combobox',{name:'Salutation'}).selectOption({ label: 'Mr.' })
await page.locator('a.select[role="combobox"]').first().click()
//await page.getByText('Mr', { exact: true }).click()
//await page.locator('a.select[role="combobox"]').first().filter({ hasText: 'Mr.' }).click();
await page.getByRole('option', { name: 'Mr.' }).click();
//await page.locator('(//a[@class="select"])[1]').fill('Mr.')
//await page.getByRole('combobox',{name:'Salutation'}).fill('Mr.')
//await page.getByRole('option', { name: 'Mr.', exact: true }).click();
await page.getByRole('textbox',{name:'First Name'}).fill('maragatha')
await page.getByRole('button',{ name: 'Save', exact: true }).click()
})
