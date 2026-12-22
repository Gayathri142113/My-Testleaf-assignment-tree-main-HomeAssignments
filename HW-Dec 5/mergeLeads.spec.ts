import {test,expect} from "@playwright/test"

test('Learn window handling',async ({page}) => {

await page.goto('http://leaftaps.com/opentaps/control/main')

await page.getByRole('textbox', { name: 'Username' }).fill('Demosalesmanager')
await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa')
await page.getByRole('button', { name: 'Login' }).click()
await page.getByRole('link', { name: 'CRM/SFA' }).click();
await page.getByRole('link', { name: 'Leads' }).click();
await page.getByRole('link', { name: 'Merge Leads' }).click();
const childWindowPromise = page.waitForEvent('popup')
//click open
await page.getByRole('link', { name: 'Lookup' }).first().click()
//capture child window
const childwindowcapture= await childWindowPromise
await childwindowcapture.waitForLoadState('domcontentloaded')
await childwindowcapture.getByText('10077', { exact: true }).click()

const childWindowPromise2 = page.waitForEvent('popup')
await page.getByRole('link', { name: 'Lookup' }).nth(1).click()
//capture child window
const childwindowcapture2= await childWindowPromise2
await childwindowcapture2.waitForLoadState('domcontentloaded')
await childwindowcapture2.getByText('10078' , { exact: true }).click()
await page.getByRole('link', { name: 'Merge', exact: true }).click()
page.on('dialog',async(alert)=>{

    let alertType=alert.type()
    console.log(alertType);
    
    let alertMessage=alert.message()
    console.log(alertMessage);

    await alert.accept()  //accept all the alert
   

})
await page.getByRole('link', { name: 'Merge', exact: true } ).click()


await page.waitForTimeout(30000)
await expect(page).toHaveTitle('View Lead | opentaps CRM')
        })

