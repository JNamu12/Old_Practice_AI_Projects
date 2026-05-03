import { testEachUser, expect } from './fixtures/testFixtures';
import { login } from './helpers/auth';
import { LoginPage } from './pages/LoginPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { stepScreenshot } from '../utils/screenshothelper';

testEachUser('Data-driven checkout', async ({ page, user }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  // add item and go to checkout
  await page.click('.inventory_item:first-child button');
  await page.click('.shopping_cart_link');
  // wait for checkout button to be visible and enabled before clicking
  await page.waitForSelector('#checkout', { state: 'visible', timeout: 10000 });
  await page.click('#checkout');

  // fill checkout with data-driven values
  await page.waitForSelector('#first-name', { state: 'visible', timeout: 5000 });
  await page.fill('#first-name', user.firstName);
  await page.fill('#last-name', user.lastName);
  await page.fill('#postal-code', String(user.postalCode));
  await page.click('#continue');

  const checkout = new CheckoutPage(page);
  await checkout.finish();
});
