import { test, expect } from '@playwright/test';

test('homepage is available', async ({ page }) => {
    const response = await page.goto('http://37.27.17.198:8084/cs/');
    await page.goto('http://37.27.17.198:8084/cs/');

    expect(response).not.toBeNull();
    expect(response.status()).toBeLessThan(400);

    await expect(page).toHaveURL(/\/cs\/?/);
    await expect(page.locator('body')).toBeVisible();

    await expect(page.getByRole('link', { name: /Clothes|Oblečení/i })).toBeVisible();
    await expect(page.getByRole('link', { name: 'PrestaShop', exact: true })).toBeVisible();
});