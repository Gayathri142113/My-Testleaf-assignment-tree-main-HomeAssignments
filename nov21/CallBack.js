let browser = "Chrome"
function checkBrowserVersion(str, cllbck){
setTimeout(() => {
console.log(`Browser ${str} is available`)
cllbck(browser);
}, 3000)
}
function browserfn (browser)
{
    console.log(`browser version to the console `,browser)
}

checkBrowserVersion(browser,browserfn)