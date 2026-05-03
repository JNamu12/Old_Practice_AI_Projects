import { test, expect } from './fixtures/testFixtures';
import { LoginPage } from './pages/LoginPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { stepScreenshot } from '../utils/screenshothelper';

test('Checkout validation shows errors for missing fields', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  // add one item and go to checkout
  await page.click('.inventory_item:first-child button');
  await page.click('.shopping_cart_link');
  const checkout = new CheckoutPage(page);
  await checkout.startCheckout();

  // click continue without filling form
  await page.click('#continue');

  const err = page.locator('.error-message-container');
  await expect(err).toBeVisible();
  await expect(err).not.toHaveText('');
});
