const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const cron = require('node-cron');
const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const fs = require('fs');
const path = require('path');

puppeteer.use(StealthPlugin());

const app = express();
const PORT = process.env.PORT || 3000;

// Security and Performance Middlewares
app.use(helmet({
  contentSecurityPolicy: false, // Disabled to allow external resources if needed
}));
app.use(compression()); // GZIP compress responses for faster loading

// Rate limiting (max 100 requests per 15 minutes per IP)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  message: 'Too many requests, please try again later.'
});
app.use('/api/', limiter);

// Enable CORS and serve static files from the current directory
app.use(cors());
app.use(express.static(__dirname));

// The URL to scrape
const TARGET_URL = 'http://shiksha.com/news/engineering-ap-eamcet-results-2026-live-scorecard-rank-card-toppers-list-at-cets-apsche-ap-gov-in-eapcet-blogId-234515';
const UPDATES_FILE = path.join(__dirname, 'updates.json');

// Function to scrape the latest update
async function scrapeLiveUpdate() {
  console.log(`[${new Date().toISOString()}] Starting scraping job...`);
  let browser;
  try {
    // Launch headless browser
    browser = await puppeteer.launch({
      headless: "new",
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security']
    });
    
    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');
    
    console.log('Navigating to target URL...');
    await page.goto(TARGET_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    
    // Extract the latest update. 
    const latestUpdates = await page.evaluate(() => {
      // Find all divs or lists that might contain a time block (e.g. "09:30 AM")
      const allDivs = Array.from(document.querySelectorAll('div, li'));
      const results = [];
      
      for (let el of allDivs) {
         let text = el.innerText.trim();
         
         // Ignore author bylines and metadata at the top of the page
         if (text.includes('Deputy Manager') || text.includes('Updated on')) {
             continue;
         }

         // Look for text matching a time pattern (e.g., 10:45 AM or IST)
         if (/([0-9]{1,2}:[0-9]{2}\s*(AM|PM)?\s*(IST)?)/i.test(text)) {
             // To avoid capturing the whole page, ensure it's a reasonably sized block
             if (text.length > 50 && text.length < 600 && !results.includes(text)) {
                 // Clean up the text a bit
                 let cleaned = text.replace(/\n+/g, ' | ').trim();
                 results.push(cleaned);
             }
         }
         // Stop after getting the 5 most recent unique updates
         if (results.length >= 5) break;
      }
      
      if (results.length === 0) {
        results.push('Waiting for latest EAMCET updates...');
      }
      
      return results;
    });

    console.log('Scraped successfully:', latestUpdates.length, 'updates found');
    
    const data = {
      timestamp: new Date().toISOString(),
      updates: latestUpdates,
      link: TARGET_URL
    };
    
    fs.writeFileSync(UPDATES_FILE, JSON.stringify(data, null, 2));
    console.log('Saved to updates.json');
    
  } catch (error) {
    console.error('Error during scraping:', error.message);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

// Schedule cron job to run every 10 minutes
cron.schedule('*/10 * * * *', () => {
  scrapeLiveUpdate();
});

// API endpoint for frontend to fetch the latest update
app.get('/api/live-update', (req, res) => {
  if (fs.existsSync(UPDATES_FILE)) {
    const data = JSON.parse(fs.readFileSync(UPDATES_FILE, 'utf8'));
    res.json(data);
  } else {
    // Return a default message if not scraped yet
    res.json({
      timestamp: new Date().toISOString(),
      updates: ['Fetching latest EAMCET updates, please wait...'],
      link: TARGET_URL
    });
  }
});

// Fallback to serve index.html for any unmatched routes (SPA/Typos)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Serving static files from ${__dirname}`);
  // Run an initial scrape immediately on startup
  scrapeLiveUpdate();
});
