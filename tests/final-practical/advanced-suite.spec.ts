
import { test, expect } from '@playwright/test';

test.describe('Advanced Playwright Test Suite', () => {

    // Test 1 - Successful Login
    test('Verify successful login @smoke', async ({ page }) => {

        await page.goto('https://www.saucedemo.com/');

        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

        await expect(page).toHaveURL(/inventory.html/);
        await expect(page.locator('.inventory_item').first()).toBeVisible();

        console.log('Login completed successfully.');

    });


    // Test 2 - Mock Failed API Response
    test('Verify failed API response @mock', async ({ page }) => {

        await page.route('https://demo.test/', async route => {

            await route.fulfill({
                contentType: 'text/html',
                body: `
                    <button id="load">Load Products</button>
                    <p id="result"></p>

                    <script>
                        document.querySelector('#load').onclick = async () => {
                            const response = await fetch('/api/products');

                            document.querySelector('#result').textContent =
                                response.ok
                                    ? 'Products loaded'
                                    : 'Internal Server Error';
                        };
                    </script>
                `
            });

        });

        await page.route('**/api/products', async route => {

            await route.fulfill({
                status: 500,
                contentType: 'application/json',
                body: JSON.stringify({
                    message: 'Internal Server Error'
                })
            });

        });

        await page.goto('https://demo.test/');

        await page.getByRole('button', {
            name: 'Load Products'
        }).click();

        await expect(page.locator('#result'))
            .toHaveText('Internal Server Error');

        console.log('API error handled successfully.');

    });


    // Test 3 - Mock Successful Login
    test('Verify mocked successful login @mock', async ({ page }) => {

        await page.route('https://demo.test/', async route => {

            await route.fulfill({
                contentType: 'text/html',
                body: `
                    <button id="login">Login</button>
                    <p id="result"></p>

                    <script>
                        document.querySelector('#login').onclick = async () => {

                            const response = await fetch('/api/login', {
                                method: 'POST'
                            });

                            const data = await response.json();

                            document.querySelector('#result').textContent =
                                data.success
                                    ? 'Login successful'
                                    : 'Login failed';
                        };
                    </script>
                `
            });

        });

        await page.route('**/api/login', async route => {

            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    success: true
                })
            });

        });

        await page.goto('https://demo.test/');

        await page.getByRole('button', {
            name: 'Login'
        }).click();

        await expect(page.locator('#result'))
            .toHaveText('Login successful');

        console.log('Mocked login completed successfully.');

    });


    // Test 4 - Block Image Requests
    test('Block all image requests @mock', async ({ page }) => {

        let blockedImages = 0;

        await page.route('**/*', async route => {

            if (route.request().resourceType() === 'image') {

                blockedImages++;

                console.log('Blocked:', route.request().url());

                await route.abort();

            } else {

                await route.continue();

            }

        });

        await page.route('https://demo.test/', async route => {

            await route.fulfill({
                contentType: 'text/html',
                body: `
                    <h1>Product Page</h1>
                    <img src="/product1.png">
                    <img src="/product2.png">
                `
            });

        });

        await page.goto('https://demo.test/');

        await expect(page.getByRole('heading', {
            name: 'Product Page'
        })).toBeVisible();

        expect(blockedImages).toBe(2);

        console.log('Total blocked images:', blockedImages);

    });


    // Test 5 - Mobile Category Navigation
    test('Navigate to category and verify product @mobile',
        async ({ page }, testInfo) => {

        console.log('Project:', testInfo.project.name);

        await page.goto('https://demowebshop.tricentis.com/');

        await page.goto('https://demowebshop.tricentis.com/books');

        await expect(page.getByRole('heading', {
            name: 'Books',
            exact: true
        })).toBeVisible();

        await expect(page.locator('.product-item').first())
            .toBeVisible();

        console.log('Product displayed successfully.');

    });


    // Test 6 - Intentional Failure for Debugging Evidence
    test('Generate failure evidence @smoke', async ({ page }) => {

        // Controlled page without external network requests
        await page.route('https://demo.test/', async route => {

            await route.fulfill({
                contentType: 'text/html',
                body: `
                    <html>
                        <head>
                            <title>Demo Store</title>
                        </head>
                        <body>
                            <h1>Advanced Playwright Testing</h1>
                        </body>
                    </html>
                `
            });

        });

        await page.goto('https://demo.test/');

        // Intentionally incorrect title
        await expect(page).toHaveTitle('Wrong Title');

    });

});
