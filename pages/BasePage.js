const { until } = require('selenium-webdriver');
const { step } = require('allure-mocha/runtime');

class BasePage {
  constructor(driver) {
    this.driver = driver;
  }

  async open() {
  try {
    console.log('[STEP] Open OrangeHRM homepage');
    await this.driver.get('https://opensource-demo.orangehrmlive.com');
    console.log('[STEP] Page loaded');
  } catch (error) {
    console.error('[ERROR] Open URL timeout');
    console.error(error.stack);
    throw error;
  }
}


  async find(locator, timeout = 15000) {
    try {
      console.log(`[STEP] Find element: ${locator}`);
      await this.driver.wait(until.elementLocated(locator), timeout);
      return await this.driver.findElement(locator);
    } catch (error) {
      console.error(`[ERROR] Find element failed: ${locator}`);
      console.error(error.stack);
      throw error;
    }
  }

  async type(locator, text) {
    try {
      console.log(`[STEP] Type "${text}" into: ${locator}`);
      const el = await this.find(locator);
      await el.clear();
      await el.sendKeys(text);
    } catch (error) {
      console.error(`[ERROR] Type failed on element: ${locator}`);
      console.error(error.stack);
      throw error;
    }
  }

  async click(locator) {
    try {
      console.log(`[STEP] Click element: ${locator}`);
      const el = await this.find(locator);
      await el.click();
    } catch (error) {
      console.error(`[ERROR] Click failed on element: ${locator}`);
      console.error(error.stack);
      throw error;
    }
  }

  async getTitle() {
    try {
      console.log('[STEP] Get page title');
      return await this.driver.getTitle();
    } catch (error) {
      console.error('[ERROR] Get title failed');
      console.error(error.stack);
      throw error;
    }
  }
}

module.exports = BasePage;
