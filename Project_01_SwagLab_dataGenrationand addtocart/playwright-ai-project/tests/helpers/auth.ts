import { Page } from '@playwright/test';

export async function login(page: Page, username = 'standard_user', password = 'secret_sauce') {
  // navigate using the retry helper if available
  try {
    // dynamic import to avoid circular deps in tests that don't include retryGoto
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const { retryGoto } = require('./retryGoto');
    await retryGoto(page, 'https://www.saucedemo.com/');
  } catch {
    await page.goto('https://www.saucedemo.com/');
  }

  await page.waitForLoadState('networkidle');
  await page.fill('#user-name', username);
  await page.fill('#password', password);
  await page.click('#login-button');
  await page.waitForLoadState('networkidle');
}

export async function logout(page: Page) {
  await page.click('#react-burger-menu-btn').catch(() => {});
  await page.click('#logout_sidebar_link').catch(() => {});
}
