import { test as baseTest, expect as baseExpect } from '@playwright/test';
import { loadUsers } from '../helpers/dataLoader';
import type { Page } from '@playwright/test';

type User = { firstName?: string; lastName?: string; postalCode?: string } | null;

const users = loadUsers();

export const test = baseTest.extend<{ user: User }>({
  user: async ({}, use) => {
    await use((users && users.length ? users[0] : null) as User);
  },
});

export const expect = baseExpect;

// Helper to generate a test for each user in data files.
export function testEachUser(title: string, fn: (ctx: { page: Page; user: any }) => Promise<void>) {
  for (const user of users) {
    // create a separate Playwright test per user
    baseTest(`${title} — ${user.firstName ?? ''} ${user.lastName ?? ''}`, async ({ page }) => {
      await fn({ page, user });
    });
  }
}

export { users };

export default test;

// Grouped-run helper: single Playwright test that runs steps per user
export function testGroupUsers(title: string, fn: (ctx: { page: Page; user: any }) => Promise<void>) {
  baseTest(title, async ({ page }) => {
    for (const user of users) {
      await baseTest.step(`${user.firstName ?? ''} ${user.lastName ?? ''}`, async () => {
        await fn({ page, user });
      });
    }
  });
}
