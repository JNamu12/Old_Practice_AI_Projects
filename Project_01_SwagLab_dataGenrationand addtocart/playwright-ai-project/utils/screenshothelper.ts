import { Page, TestInfo } from '@playwright/test';

export async function stepScreenshot(
  page: Page,
  testInfo: TestInfo,
  stepName: string
) {
  const shot = await page.screenshot();
  await testInfo.attach(stepName, {
    body: shot,
    contentType: 'image/png',
  });
}