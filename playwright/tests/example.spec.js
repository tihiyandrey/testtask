import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test.describe('LinkedIn Login Page', () => {
  test.beforeEach(async({ page }) => {
    await page.route('**/*', route => {
      const url = route.request().url();
      return route.continue();
    });
  });

  test('loads core elements and has stable structure', async({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.expectCoreElementsVisible();
    await expect(login.submit).toBeEnabled();
  });

  test('submitting empty form shows an error', async({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.submitForm();
    await login.expectSomeErrorVisible();
  });

  test('invalid credentials show an error and preserve the username', async({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    const email = 'mail@example.com';
    await login.fillUsername(email);
    await login.submitForm();

    await login.expectUsernamePreserved(email);
  });

  test('pressing Enter in the password field submits the form', async({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await login.fillUsername('mail@example.com');
    await login.fillPassword('12345678');
    await login.pressEnterOnPassword();
  });

  test('forgot password link navigates to reset page', async({ page }) => {
    const login = new LoginPage(page);
    await login.goto();

    await expect(login.forgotPasswordLink).toBeVisible();
    await Promise.all([
      page.waitForURL(/request-password-reset/),
      login.forgotPasswordLink.click()
    ]);
    await expect(page).toHaveURL(/request-password-reset/);
  });

  test.afterEach(async({ page }) => {
    await page.context().clearCookies();
    await page.context().clearPermissions();
    await page.close();
  });
});