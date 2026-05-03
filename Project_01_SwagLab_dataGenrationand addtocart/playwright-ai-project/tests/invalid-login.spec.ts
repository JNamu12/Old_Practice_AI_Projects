import { test, expect } from './fixtures/testFixtures';
import { LoginPage } from './pages/LoginPage';
import { stepScreenshot } from '../utils/screenshothelper';

test('Invalid login shows error message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('bad_user', 'wrong_pass');

  await loginPage.expectError(/username and password/i);
});
