import {test, expect} from "@playwright/test"

test.use({

storageState:'Data/sflogin.json'

})

test('storageState to skip the login',async ({page}) => {

//await page.goto("https://login.salesforce.com/")

await page.goto("https://orgfarm-1312f3e307-dev-ed.develop.lightning.force.com/lightning/page/home")

//await page.getByRole('button',{name:'App Launcher'}).click()
await page.locator('//button[@title="App Launcher"]').click()

await page.waitForTimeout(2000)
await page.locator('//button[text()="View All"]').click()
await page.waitForTimeout(20000)
//let str=page.locator('(//a[@class="slds-text-heading_small"])[10]')
//console.log(str)
await page.locator('(//a[@class="slds-text-heading_small"])[10]').click();
//await page.locator('//button[@class="slds-button slds-button_icon appdev-panel-button slds-p-around_x-small slds-p-horizontal_x-small"]').click()
await page.locator('lightning-primitive-icon').nth(11).click();
await page.locator('//span[text()="New Lead"]').click();
await page.locator('//*[@role="combobox" and @aria-label="Salutation"]').click();
//await page.locator('//*[@role="combobox" and data-value="Mrs."]').click();
await page.getByRole('option', { name: 'Mrs.', exact: true }).click();
await page.locator('input[name="lastName"]').fill('Kalyani');
await page.locator('input[name="Company"]').fill('TCS');  
await page.locator('//button[@name="SaveEdit"]').click()


//let str=await page.locator('//div[@class="slds-theme--success slds-notify--toast slds-notify slds-notify--toast forceToastMessage"]').textContent();

//console.log(str)
/*page.on('dialog', async (dialog) => {
    let str=page.locator('input[name="lastName"]')
    // Inspect dialog properties
    console.log(dialog.type());       // 'alert', 'confirm', 'prompt', or 'beforeunload'
    console.log(dialog.message()); // The text inside the alert
   // console.log('Default:', dialog.defaultValue()); // Default input text (for prompts)

    // Assert the message
    expect(dialog.message()).toContain(str + " was created");


})*/
})