import {test, expect} from "@playwright/test"

test('Edit Lead',async ({page}) => {

await page.goto("https://leaftaps.com/opentaps/control/main")

await page.locator('input[id="username"]').fill('democsr2')

await page.locator('#password').fill('crmsfa')
await page.locator('.decorativeSubmit').click()
await page.getByRole('link', { name: 'CRM/SFA' }).click();
//await page.getByRole('link', { name: 'Leads' }).click();
await page.getByRole('link', { name: 'Create Lead' }).click()
await page.waitForTimeout(20000)
await page.locator('(//input[@name="companyName"])[2]').fill('TCS')
await page.locator('(//input[@name="firstName"])[3]').fill('Keerthi')
await page.locator('(//input[@name="lastName"])[3]').fill('Suresh')
await page.locator('//input[@name="submitButton"]').click()
await page.getByRole('link', { name: 'Edit' }).click();
await page.locator('(//input[@name="companyName"])[2]').fill('TCS2')
await page.getByRole('button', { name: 'Update' }).click();
 })
