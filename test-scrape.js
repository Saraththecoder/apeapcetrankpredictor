const axios = require('axios');
const cheerio = require('cheerio');

async function test() {
  const url = 'http://shiksha.com/news/engineering-ap-eamcet-results-2026-live-scorecard-rank-card-toppers-list-at-cets-apsche-ap-gov-in-eapcet-blogId-234515';
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);
    
    // Look for common live blog classes, e.g., 'live-blog', 'update', 'time'
    const updates = [];
    $('[class*="live-blog"], [class*="update"], [class*="time"]').each((i, el) => {
      if (i < 10) { // Limit output
        updates.push({
           class: $(el).attr('class'),
           text: $(el).text().trim().substring(0, 100)
        });
      }
    });
    
    console.log(JSON.stringify(updates, null, 2));
  } catch(e) {
    console.error(e);
  }
}
test();
