/* browser- actual browser instance (edge,chrome and firefox)
   context -isolated incognito session
   page- tab inside this context */

import { chromium, test,webkit } from "playwright/test";

test('launch browser',async() => {
    
 let browser =await webkit.launch({headless:false})
 let context= await browser.newContext()
 let page= await context.newPage()

 await page.goto('https://www.amazon.in/')
 await page.waitForTimeout(3000)

 })

 test('launch browser using page fixture',async({page}) => {

//  let browser =await webkit.launch({headless:false})
//  let context= await browser.newContext()
//  let page= await context.newPage()

 await page.goto('https://www.google.com/')
 await page.waitForTimeout(3000)

 })