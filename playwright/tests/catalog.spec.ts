import { test, expect } from '@playwright/test';

test.describe('Catalog', () => {
  test('displays products on home page', async ({ page }) => {
    await page.goto('/');

    // Wait for products to load
    await expect(page.getByText('Our Products')).toBeVisible();

    // Verify products are displayed
    await expect(page.getByText('Handmade Leather Wallet')).toBeVisible();
    await expect(page.getByText('Vintage Denim Jacket')).toBeVisible();
  });

  test('navigates to product detail page when clicking View', async ({ page }) => {
    await page.goto('/');

    // Click View button on first product
    await page.getByRole('button', { name: /view/i }).first().click();

    // Verify product detail page
    await expect(page.getByRole('heading', { name: /handmade leather wallet/i })).toBeVisible();
    await expect(page.getByText(/₹1,299.00/)).toBeVisible();
    await expect(page.getByText(/slim full-grain leather wallet/i)).toBeVisible();
  });

  test('adds product to cart from catalog', async ({ page }) => {
    await page.goto('/');

    // Click Add to Cart on first product
    await page.getByRole('button', { name: /add to cart/i }).first().click();

    // Verify cart count updates
    await expect(page.getByTestId('cart-count')).toHaveText('1');
  });

  test('displays error banner when API fails', async ({ page }) => {
    await page.goto('/?fixture=error');

    // Wait for error banner
    await expect(page.getByTestId('error-banner')).toBeVisible();
    await expect(page.getByText(/failed to load products/i)).toBeVisible();
  });

  test('displays empty state when no products', async ({ page }) => {
    // Mock empty products response
    await page.route('/api/products.json', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    await page.goto('/');

    await expect(page.getByTestId('empty-state')).toBeVisible();
    await expect(page.getByText(/no products available/i)).toBeVisible();
  });
});

