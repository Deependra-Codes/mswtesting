import { test, expect } from '@playwright/test';




test.describe('Cart Management', () => {
  test.beforeEach(async ({ page }) => {
    // Add items to cart
    await page.goto('/');
    await page.getByRole('button', { name: /add to cart/i }).first().click();
    await page.getByRole('button', { name: /add to cart/i }).nth(1).click();
  });

  test('displays cart items with correct totals', async ({ page }) => {
    await page.goto('/cart');

    // Verify cart items
    await expect(page.getByText('Handmade Leather Wallet')).toBeVisible();
    await expect(page.getByText('Vintage Denim Jacket')).toBeVisible();

    // Verify order summary
    await expect(page.getByText(/order summary/i)).toBeVisible();
    await expect(page.getByText(/2 items/i)).toBeVisible();
  });

  test('updates quantity in cart', async ({ page }) => {
    await page.goto('/cart');

    // Find quantity input for first item
    const quantityInput = page.getByLabel(/quantity/i).first();
    await quantityInput.clear();
    await quantityInput.fill('3');

    // Verify total updates (should show updated subtotal)
    await expect(page.getByText(/3 items/i)).toBeVisible();
  });

  test('removes item from cart', async ({ page }) => {
    await page.goto('/cart');

    // Verify both items are present
    await expect(page.getByText('Handmade Leather Wallet')).toBeVisible();
    await expect(page.getByText('Vintage Denim Jacket')).toBeVisible();

    // Remove first item
    await page.getByRole('button', { name: /remove/i }).first().click();

    // Verify item is removed
    await expect(page.getByText('Handmade Leather Wallet')).not.toBeVisible();
    await expect(page.getByText('Vintage Denim Jacket')).toBeVisible();
  });

  test('shows empty cart message when cart is empty', async ({ page }) => {
    await page.goto('/cart');

    // Remove all items
    const removeButtons = page.getByRole('button', { name: /remove/i });
    const count = await removeButtons.count();
    for (let i = 0; i < count; i++) {
      await removeButtons.first().click();
    }

    // Verify empty state
    await expect(page.getByTestId('empty-cart')).toBeVisible();
    await expect(page.getByText(/your cart is empty/i)).toBeVisible();
  });

  test('navigates to checkout from cart', async ({ page }) => {
    await page.goto('/cart');

    await page.getByRole('button', { name: /proceed to checkout/i }).click();

    await expect(page.getByRole('heading', { name: /checkout/i })).toBeVisible();
  });
});

