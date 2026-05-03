import { Page } from '@playwright/test';

export async function retryGoto(page: Page, url: string, attempts = 3, delayMs = 1000) {
  let lastErr: any;
  for (let i = 0; i < attempts; i++) {
    try {
      await page.goto(url, { waitUntil: 'load' });
      return;
    } catch (err) {
      lastErr = err;
      if (i < attempts - 1) {
        // exponential backoff
        await new Promise((r) => setTimeout(r, delayMs * Math.pow(2, i)));
      }
    }
  }
  throw lastErr;
}
