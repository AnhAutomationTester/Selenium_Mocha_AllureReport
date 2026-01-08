const { Builder, logging } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

logging.installConsoleHandler();
logging.getLogger('webdriver').setLevel(logging.Level.INFO);

async function buildDriver() {
  const options = new chrome.Options();
  options.setPageLoadStrategy('eager');
  // options.addArguments('--headless=new');
  options.addArguments(
  '--start-maximized',
  '--disable-infobars',
  '--disable-gpu',
  '--no-sandbox',
  '--disable-dev-shm-usage',
  '--disable-extensions',
  '--disable-backgrounding-occluded-windows',
  '--disable-renderer-backgrounding'
);

  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();

  await driver.manage().setTimeouts({
    pageLoad: 90000,
    implicit: 0
  });

  return driver;
}

module.exports = {buildDriver};
