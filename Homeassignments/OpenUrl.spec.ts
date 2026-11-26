
import { chromium, test } from "playwright/test";


test('launch webkit browser',async() => {
    
 let browser =await chromium.launch({headless:false})
 let context= await browser.newContext()
 let page= await context.newPage()

  await page.goto('https://www.flipkart.com')
  await page.waitForTimeout(3000)
const title= await page.title()
 console.log("Title",title)
 console.log("URL",page.url())
 })
test('launch Edge browser',async() => {
    
 //let browser =await chromium.launch({headless:false})
 let browser =await chromium.launch({headless:false,channel:'msedge'});
 let context= await browser.newContext()
 let page= await context.newPage()

 await page.goto('https://www.redbus.in')
 await page.waitForTimeout(3000)
 const title2= await page.title()

 console.log("Tilte",title2)
 console.log(page.url())
 })
 