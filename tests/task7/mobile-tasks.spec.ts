
import { test, expect } from '@playwright/test';

// Task 7 - Mobile category navigation and product verification

test('Navigate to category and verify product @mobile',
    async ({ page }, testInfo) => {

    console.log('Project:', testInfo.project.name);

    // Step 1: Open homepage
    await page.goto('https://demowebshop.tricentis.com/');

    // Step 2: Navigate to Books category
    await page.goto('https://demowebshop.tricentis.com/books');

    // Step 3: Verify category heading
    await expect(
        page.getByRole('heading', {
            name: 'Books',
            exact: true
        })
    ).toBeVisible();

    // Step 4: Verify a product is displayed
    const product = page.locator('.product-item').first();

    await expect(product).toBeVisible();

    console.log('Category: Books');
    console.log('Product is displayed successfully.');

});
