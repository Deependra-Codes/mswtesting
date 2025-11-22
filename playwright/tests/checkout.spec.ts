import { test, expect } from '@playwright/test';

test.describe('Checkout Flow', () => {
  test('user can complete full checkout flow', async ({ page }) => {
    // Navigate to home page
    await page.goto('/');

    // Wait for products to load
    await expect(page.getByText('Our Products')).toBeVisible();

    // Click on first product's "View" button
    await page.getByRole('button', { name: /view/i }).first().click();

    // Verify we're on product page
    await expect(page.getByRole('heading', { name: /handmade leather wallet/i })).toBeVisible();

    // Add to cart
    await page.getByRole('button', { name: /add to cart/i }).click();

    // Verify cart count updated
    await expect(page.getByTestId('cart-count')).toHaveText('1');

    // Navigate to cart
    await page.getByRole('link', { name: /cart/i }).click();

    // Verify cart page
    await expect(page.getByRole('heading', { name: /shopping cart/i })).toBeVisible();
    await expect(page.getByText('Handmade Leather Wallet')).toBeVisible();

    // Proceed to checkout
    await page.getByRole('button', { name: /proceed to checkout/i }).click();

    // Fill checkout form
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', 'test@example.com');
    await page.fill('input[name="phone"]', '1234567890');
    await page.fill('input[name="address"]', '123 Test Street');
    await page.fill('input[name="city"]', 'Test City');
    await page.fill('input[name="state"]', 'Test State');
    await page.fill('input[name="zipCode"]', '12345');

    // Submit order
    await page.getByRole('button', { name: /submit order/i }).click();

    // Verify success message
    await expect(page.getByTestId('checkout-success')).toBeVisible();
    await expect(page.getByText(/order received/i)).toBeVisible();
    await expect(page.getByText(/ord-2024/i)).toBeVisible();
  });

  test('checkout form validates required fields', async ({ page }) => {
    // Add item to cart first
    await page.goto('/');
    await page.getByRole('button', { name: /add to cart/i }).first().click();
    await page.getByRole('link', { name: /cart/i }).click();
    await page.getByRole('button', { name: /proceed to checkout/i }).click();

    // Try to submit without filling form
    await page.getByRole('button', { name: /submit order/i }).click();

    // Verify validation errors
    await expect(page.getByText(/name is required/i)).toBeVisible();
    await expect(page.getByText(/email is required/i)).toBeVisible();
  });

  test('checkout form validates email format', async ({ page }) => {
    // Add item to cart first
    await page.goto('/');
    await page.getByRole('button', { name: /add to cart/i }).first().click();
    await page.getByRole('link', { name: /cart/i }).click();
    await page.getByRole('button', { name: /proceed to checkout/i }).click();

    // Fill invalid email
    await page.fill('input[name="email"]', 'invalid-email');
    await page.getByRole('button', { name: /submit order/i }).click();

    // Verify email validation error
    await expect(page.getByText(/please enter a valid email address/i)).toBeVisible();
  });
});

