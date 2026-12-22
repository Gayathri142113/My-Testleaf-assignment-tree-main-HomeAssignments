import {test,expect} from "@playwright/test"
import path from 'path'

test('Multiple file upload with <input type=file',async ({page}) => {

await page.goto('https://www.leafground.com/file.xhtml')
//direct upload

//await page.getByRole('button',{name:"Choose"}).first().setInputFiles('Data/TestLeaf Logo.png')
// await page.locator('(//input[@type="file"])[1]').setInputFiles('Data/TestLeaf Logo.png')
//await page.locator('(//p[@class="main-2"])[1]').click()
//ait page.locator('.uploadResume resman-btn-primary resman-btn-small')
console.log(__dirname)
let path1=path.join(__dirname,'../../../Data/img1.png')
let path2=path.join(__dirname,'../../../Data/img2.jpeg')
let filearr = [path1,path2]
let fileupload=page.locator('(//input[@type="file"])[2]')

await fileupload.setInputFiles([
 path.join(filearr[0]),
 path.join(filearr[0])
])
await page.getByRole('button',{name:'Upload'}).click()
console.log("Files Uploded successfully from paths:",path1,path2)
})