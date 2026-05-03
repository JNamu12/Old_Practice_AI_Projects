import { test, expect } from './fixtures/testFixtures';
import { login } from './helpers/auth';
import { CartPage } from './pages/CartPage';
import { stepScreenshot } from '../utils/screenshothelper';

test('Cart operations: add and remove items', async ({ page }) => {
  await login(page);
  await expect(page).toHaveURL(/inventory/);
  const cart = new CartPage(page);
  await cart.addFirstTwoItems();
  await cart.openCart();
  await cart.expectItemCount(2);
  await cart.removeFirstItem();
  await cart.expectItemCount(1);
});
