const { By } = require('selenium-webdriver');
const allure = require('allure-js-commons');
const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  constructor(driver) {
    super(driver);

    this.usernameInput = By.name('username');
    this.passwordInput = By.name('password');
    this.loginButton = By.css('button[type="submit"]');
    this.errorMessage = By.css('.oxd-alert-content-text');
  }

  async login(username, password) {
    await allure.step('Login with username and password', async () => {
      await allure.step(`Enter username: ${username}`, async () => {
        await this.type(this.usernameInput, username);
      });

      await allure.step('Enter password', async () => {
        await this.type(this.passwordInput, password);
      });

      await allure.step('Click Login button', async () => {
        await this.click(this.loginButton);
      });
    });
  }

  async getErrorMessage() {
    return await allure.step('Get login error message', async () => {
      const el = await this.find(this.errorMessage);
      return await el.getText();
    });
  }
}

module.exports = LoginPage;
