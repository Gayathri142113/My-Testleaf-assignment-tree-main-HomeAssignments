import {test,expect} from "@playwright/test"


test('Loctors- Create Lead',async ({page}) => {


await page.goto('https://login.salesforce.com')
await page.getByRole('link',{name:"Log In with Username"}).click()
await page.locator("#username").fill("maragathakalyani.s.20c05c93f81a@agentforce.com");
await page.locator("#Login").click();
await page.locator("#password").fill("Nekeki@14");
await page.locator("#Login").click();
await page.waitForTimeout(30000);
await page.context().storageState({ path: "storager/storageState.json" });
//await page.waitForTimeout(20000)
//await page.locator('//button[@title="App Launcher"]').click()
//await page.locator('//button[text()="View All"]').click()
//await page.waitForTimeout(20000)
//await page.locator('(//a[@class="slds-text-heading_small"])[8]').click();
/*await page.locator('//button[@class="slds-button slds-button_icon appdev-panel-button slds-p-around_x-small slds-p-horizontal_x-small"]').click()
await page.locator('lightning-primitive-icon').nth(12).click();
await page.locator('//span[text()="New Lead"]').click();
await page.locator('//*[@role="combobox" and @aria-label="Salutation"]').click();

// Click an option from the expanded list
await page.locator('//*[@role="combobox" and text()="Mrs."]').click();
await page.locator('input[name="lastName"]').fill('Kalyani');
await page.locator('input[name="Company"]').fill('TCS');
await page.locator('input[name="Save"]').click()
let str=page.locator('input[name="lastName"]')


page.on('dialog', async (dialog) => {
    // Inspect dialog properties
    console.log('Type:', dialog.type());       // 'alert', 'confirm', 'prompt', or 'beforeunload'
    console.log('Message:', dialog.message()); // The text inside the alert
   // console.log('Default:', dialog.defaultValue()); // Default input text (for prompts)

    // Assert the message
    expect(dialog.message()).toContain(str + " was created");


})*/
})
