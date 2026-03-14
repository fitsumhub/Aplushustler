import { test, expect } from '@playwright/test';

const pages = [
  '/',
  '/blog',
  '/earning-apps',
  '/online-jobs',
  '/internet-tips',
  '/crypto-guides',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/disclaimer'
];

test.describe('Sanity Checks', () => {
  for (const url of pages) {
    test(`should load ${url}`, async ({ page }) => {
      await page.goto(url);
      await page.waitForLoadState('networkidle');
      // Verify no big error text
      const bodyText = await page.textContent('body');
      expect(bodyText).not.toContain('404');
      expect(bodyText).not.toContain('Error');
      
      // Check for footer
      await expect(page.getByText('All rights reserved.')).toBeVisible();
    });
  }
});
