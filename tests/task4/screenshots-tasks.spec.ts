import { test, expect } from '@playwright/test';


// Task 1: Intentional failure
// Verify automatic screenshot on failure

test('Intentional failure screenshot', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // Intentionally incorrect expected title
    await expect(page).toHaveTitle('Wrong Title');

});


// Task 2: Capture screenshots at 3 navigation points

test('Capture screenshots during navigation', async ({ page }) => {

    // Screenshot 1: Homepage

    await page.goto('https://demowebshop.tricentis.com/');

    await page.screenshot({
        path: 'screenshots/task4/homepage.png',
        fullPage: true
    });


    // Screenshot 2: Search Results

    await page.locator('#small-searchterms').fill('computer');

    await page.locator('.search-box-button').click();

    await expect(page.locator('.product-item').first())
        .toBeVisible();

    await page.screenshot({
        path: 'screenshots/task4/search-results.png',
        fullPage: true
    });


    // Screenshot 3: Product Page

    await page.locator('.product-title a').first().click();

    await expect(page.locator('.product-name'))
        .toBeVisible();

    await page.screenshot({
        path: 'screenshots/task4/product-page.png',
        fullPage: true
    });

});


// Task 3: Capture a specific element

test('Capture specific element screenshot', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#login-button').screenshot({
        path: 'screenshots/task4/login-button.png'
    });

});