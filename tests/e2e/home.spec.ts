import { test, expect } from '@playwright/test';

test('homepage has title and hero section', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/A Plus Hustler/);

  // Check for hero text
  await expect(page.getByRole('heading', { name: 'Earn Money Online from Ethiopia' })).toBeVisible();
  
  // Check for View Earning Apps button
  const startLearning = page.getByRole('link', { name: 'Get Started Now' });
  await expect(startLearning).toBeVisible();
  
  // Verify it goes to earning-apps
  await startLearning.click();
  await expect(page).toHaveURL(/\/earning-apps/);
});

test('navigation to blog works', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Blog', exact: true }).first().click();
  await expect(page).toHaveURL(/\/blog/);
  await expect(page.getByRole('heading', { name: 'Blog', exact: true })).toBeVisible();
});

test('navigation to earning apps works', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Earning Apps', exact: true }).first().click();
  await expect(page).toHaveURL(/\/earning-apps/);
  await expect(page.getByRole('heading', { name: 'Earning Apps', exact: true })).toBeVisible();
});

test('contact form submission works', async ({ page }) => {
  await page.goto('/contact');
  
  await page.getByLabel('Full Name').fill('Test User');
  await page.getByLabel('Email Address').fill('test@email.com');
  await page.getByLabel('Message').fill('This is a test message.');
  
  await page.click('button:has-text("Send Discovery Request")');
  
  await expect(page.getByText('Message sent!')).toBeVisible();
});
