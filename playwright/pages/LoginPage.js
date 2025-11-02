import { expect } from '@playwright/test';

export class LoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.url = '/login';

    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.submit = page.locator('button[data-litms-control-urn="login-submit"], button[type="submit"]');

    this.fieldErrors = page.locator('[id^="error-for-"]');
    this.forgotPasswordLink = page.locator('a[href*="request-password-reset"]');
  }

  async goto() {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
    await expect(this.page).toHaveURL(/\/login/);
    await expect(this.page).toHaveTitle(/LinkedIn/i);
  }

  async fillUsername(value) {
    await this.username.fill('');
    await this.username.type(value);
    await expect(this.username).toHaveValue(value);
  }

  async fillPassword(value) {
    await this.password.fill('');
    await this.password.type(value);
    await expect(this.password).toHaveValue(value);
  }

  async submitForm() {
    await expect(this.submit).toBeVisible();
    await this.submit.click();
  }

  async pressEnterOnPassword() {
    await this.password.press('Enter');
  }

  async expectCoreElementsVisible() {
    await expect(this.username).toBeVisible();
    await expect(this.password).toBeVisible();
    await expect(this.submit).toBeVisible();
    await expect(this.username).toBeEditable();
    await expect(this.password).toBeEditable();
  }

  async expectSomeErrorVisible() {
    const error = this.fieldErrors.first();
    await expect(error).toBeVisible();
  }

  async expectUsernamePreserved(expected) {
    await expect(this.username).toHaveValue(expected);
  }
}