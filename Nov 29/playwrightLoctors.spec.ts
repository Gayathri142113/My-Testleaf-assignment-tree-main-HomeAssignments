import {test, expect} from "@playwright/test"

test('Create Lead using playwright Loctors',async ({page}) => {
const rev=1000000.50
await page.goto("https://leaftaps.com/opentaps/control/main")

await page.getByRole('textbox', { name: 'Username' }).fill('Demosalesmanager')
await page.getByRole('textbox', { name: 'Password' }).fill('crmsfa')
await page.getByRole('button', { name: 'Login' }).click()
await page.getByRole('link', { name: 'CRM/SFA' }).click();
await page.getByRole('link', { name: 'Leads' }).click()
await page.getByRole('link', { name: 'Merge Leads' }).click()
await page.getByRole('link', { name: 'Lookup' }).first().click();
await page.getByRole('textbox').and(page.locator('//input[@id="createLeadForm_companyName"]')).fill("TCS")
await page.getByRole('textbox').and(page.locator('#createLeadForm_firstName')).fill("Aishwarya")
await page.getByRole('textbox').and(page.locator('#createLeadForm_lastName')).fill("Rai")
await page.getByRole('textbox').and(page.locator('#createLeadForm_personalTitle')).fill('Mrs')
await page.getByRole('textbox').and(page.locator('#createLeadForm_generalProfTitle')).fill("Senior Engineer")
await page.getByRole('textbox').and(page.locator('#createLeadForm_departmentName')).fill("QET")
await page.getByRole('textbox').and(page.locator('#createLeadForm_annualRevenue')).fill(`${rev}`);
await page.getByRole('textbox').and(page.locator('#createLeadForm_primaryPhoneNumber')).fill("044235454")
await page.getByRole('button', { name: 'Create Lead' }).click()
await page.waitForTimeout(40000)
 })
