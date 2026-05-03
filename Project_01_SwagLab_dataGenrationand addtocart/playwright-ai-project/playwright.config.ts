import dotenv from 'dotenv';
import { defineConfig, devices } from '@playwright/test';


dotenv.config();

export default defineConfig({
  testDir: 'tests',
  timeout: 90_000,
  expect: { timeout: 5000 },
  use: {
    headless: false,
    // enable slowMo for interactive debugging
    screenshot: "on",              // capture screenshot for each test step
    //video: "retain-on-failure",    // optional: record video if test fails
    launchOptions: { slowMo: 500 },
    actionTimeout: 30_000,
    viewport: { width: 1280, height: 720 },
    trace: 'on-first-retry',
    //screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    //{ name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],
  retries: 3,
  //reporter: [['html']],
  reporter: [
    ["html", { outputFolder: "playwright-report" }] // generate HTML report
  ],

});
