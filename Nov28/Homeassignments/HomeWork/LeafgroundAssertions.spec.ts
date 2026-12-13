import {test,expect} from "@playwright/test"


test('Learn LeafgroundAssertions',async ({page}) => {


await page.goto('https://leafground.com/input.xhtml')
await expect (page.getByPlaceholder('Disabled')).toBeDisabled()
console.log('toBeDisabled',await expect (page.getByPlaceholder('Disabled')).toBeDisabled())
await expect (page.getByPlaceholder('Babu Manickam')).toBeEditable()
console.log('toBeEditable',await expect (page.getByPlaceholder('Babu Manickam')).toBeEditable())
await page.getByPlaceholder('Babu Manickam').fill('Nethra')
//await expect (page.getByPlaceholder('Your email and tab')).toBeDisabled()
//console.log('toBeDisabled',await expect (page.getByPlaceholder('Your email and tab')).toBeDisabled())
await page.getByRole('textbox',{name:'Username'}).clear()
await page.getByRole('textbox',{name:'Username'}).fill('Playwright Learning')

})

