const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
puppeteer.use(StealthPlugin());

async function test() {
  const browser = await puppeteer.launch({ headless: "new", args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.goto('http://shiksha.com/news/engineering-ap-eamcet-results-2026-live-scorecard-rank-card-toppers-list-at-cets-apsche-ap-gov-in-eapcet-blogId-234515', { waitUntil: 'domcontentloaded' });
  
  const blocks = await page.evaluate(() => {
    // Let's find all divs or lists that might contain a time block (e.g. "09:30 AM")
    const allDivs = Array.from(document.querySelectorAll('div, li'));
    const results = [];
    
    for (let el of allDivs) {
       // Look for text matching a time pattern (e.g., 10:45 AM or IST)
       if (/([0-9]{1,2}:[0-9]{2}\s*(AM|PM)?\s*(IST)?)/i.test(el.innerText)) {
           // To avoid capturing the whole page, ensure it's a reasonably sized block
           if (el.innerText.length > 20 && el.innerText.length < 500 && !results.includes(el.innerText)) {
               results.push(el.innerText);
           }
       }
    }
    return results;
  });
  
  console.log(JSON.stringify(blocks, null, 2));
  await browser.close();
}
test();
