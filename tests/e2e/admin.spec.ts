import { test, expect } from '@playwright/test';

test.describe('Admin Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/admin');
    if (page.url().includes('/admin/login')) {
      await page.fill('#admin-password', 'Fitsum');
      await page.fill('#admin-pin', '20209609');
      await page.click('#admin-login-btn');
      await page.waitForURL(/\/admin(?!\/login)/);
    }
  });

  test('should load admin dashboard', async ({ page }) => {
    await expect(page.getByText('Admin Portal')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Dashboard' })).toBeVisible();
  });

  test('should manage categories', async ({ page }) => {
    await page.getByRole('link', { name: 'Categories' }).click();
    await expect(page.getByText('Content Categories')).toBeVisible();

    // Add new category
    await page.getByRole('button', { name: 'New Category' }).click();
    await page.getByPlaceholder('e.g. Earning Apps').fill('New E2E Category');
    await page.getByPlaceholder('Briefly describe what goes into this category...').fill('This is a category created by E2E tests.');
    await page.click('button:has-text("Create Category")');

    // Verify it appeared
    await expect(page.getByText('New E2E Category')).toBeVisible();
  });

  test('should navigate to new post page', async ({ page }) => {
    await page.getByRole('link', { name: 'All Posts' }).click();
    await page.getByRole('link', { name: 'New Post' }).click();
    
    await expect(page.getByText('Create New Post')).toBeVisible();
    await expect(page.getByText('Title', { exact: true })).toBeVisible();
    await expect(page.getByPlaceholder('The Ultimate Guide to...')).toBeVisible();
  });

  test('should search for posts', async ({ page }) => {
    await page.getByRole('link', { name: 'All Posts' }).click();
    const searchInput = page.getByPlaceholder('Search posts...');
    await searchInput.fill('Non Existent Post Query 9999xyz');
    
    await expect(page.getByText('No posts found matching your search.')).toBeVisible();
  });
});
