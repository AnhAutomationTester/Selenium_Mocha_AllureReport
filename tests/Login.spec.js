const { expect } = require('chai');
const { buildDriver } = require('../utils/DriverManager');
const LoginPage = require('../pages/LoginPage');

describe('OrangeHRM Login', function () {
  this.timeout(90000);
  let driver;
  let loginPage;
  
  beforeEach(async () => {
    console.log('>>> BEFORE EACH RUN');
    driver = await buildDriver();
    loginPage = new LoginPage(driver);
    await loginPage.open();
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Login success with valid credentials', async () => {
    await loginPage.login('Admin', 'admin123');
  });

  it('Login failed with invalid credentials', async () => {
    await loginPage.login('wrong', 'wrong');
  });
});
