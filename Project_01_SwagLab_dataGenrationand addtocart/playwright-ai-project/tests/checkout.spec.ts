import { test, expect } from './fixtures/testFixtures';
import { login } from './helpers/auth';
import { generateUserData } from '../utils/aiHelper';
import { LoginPage } from './pages/LoginPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { stepScreenshot } from '../utils/screenshothelper';

test('Checkout flow with AI-generated data', async ({ page }) => {
  // fall back to static data if OpenAI key not present
  let userData = { firstName: 'Test', lastName: 'User', postalCode: '12345' } as any;
  try {
    userData = await generateUserData();
  } catch {
    // ignore AI errors during sample run
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await page.click('.inventory_item:first-child button');
  await page.click('.shopping_cart_link');

  const checkout = new CheckoutPage(page);
  await checkout.startCheckout();
  await checkout.fillCustomer(userData.firstName || 'Test', userData.lastName || 'User', userData.postalCode || '12345');
  await checkout.finish();
});