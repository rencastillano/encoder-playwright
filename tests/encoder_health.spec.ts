import { test, expect } from '@playwright/test';

//Health Check
test('has title', async ({ page }) => {
  await page.goto('https://encoder.uat.parkmate.ai/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/ParkMate Encoder Login/);
});

