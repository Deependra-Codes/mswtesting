import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test('keyboard navigation works on product cards', async ({ page }) => {
    await page.goto('/');

    // Tab to first product card button
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    // Press Enter on View button
    await page.keyboard.press('Enter');

    // Verify navigation to product page
    await expect(page.getByRole('heading', { name: /handmade leather wallet/i })).toBeVisible();
  });

  test('cart count has proper aria label', async ({ page }) => {
    await page.goto('/');

    // Add item to cart
    await page.getByRole('button', { name: /add to cart/i }).first().click();

    // Check aria label on cart count
    const cartCount = page.getByTestId('cart-count');
    await expect(cartCount).toHaveAttribute('aria-label', /1 items in cart/i);
  });

  test('product card buttons have proper aria labels', async ({ page }) => {
    await page.goto('/');

    const viewButton = page.getByRole('button', { name: /view/i }).first();
    await expect(viewButton).toHaveAttribute('aria-label', /view/i);

    const addButton = page.getByRole('button', { name: /add to cart/i }).first();
    await expect(addButton).toHaveAttribute('aria-label', /add.*to cart/i);
  });

  test('form fields have proper labels and error messages', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /add to cart/i }).first().click();
    await page.getByRole('link', { name: /cart/i }).click();
    await page.getByRole('button', { name: /proceed to checkout/i }).click();

    // Check that form fields have labels
    const nameInput = page.getByLabel(/full name/i);
    await expect(nameInput).toBeVisible();

    const emailInput = page.getByLabel(/email/i);
    await expect(emailInput).toBeVisible();

    // Submit form and check error messages
    await page.getByRole('button', { name: /submit order/i }).click();

    // Verify error messages are associated with inputs
    await expect(page.getByText(/name is required/i)).toBeVisible();
    await expect(nameInput).toHaveAttribute('aria-invalid', 'true');
  });
});

