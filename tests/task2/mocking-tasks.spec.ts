import { test, expect } from '@playwright/test';

// Task 2 - Test 1: Mock a failed API call (500)

test('Mock failed API response @mock', async ({ page }) => {

    await page.route('**/api/products', async route => {
        await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({
                message: 'Internal Server Error'
            })
        });
    });

    await page.route('https://demo.test/', async route => {
        await route.fulfill({
            contentType: 'text/html',
            body: `
                <h1>Products</h1>
                <button id="load">Load Products</button>
                <p id="message"></p>

                <script>
                    document.querySelector('#load').onclick = async () => {
                        const response = await fetch('/api/products');

                        if (!response.ok) {
                            document.querySelector('#message').textContent =
                                'Failed to load products';
                        }
                    };
                </script>
            `
        });
    });

    await page.goto('https://demo.test/');

    await page.getByRole('button', {
        name: 'Load Products'
    }).click();

    await expect(
        page.getByText('Failed to load products')
    ).toBeVisible();

    console.log('Test 1: Error message displayed successfully.');

});


// Task 2 - Test 2: Mock a successful login API

test('Mock successful login response @mock', async ({ page }) => {

    await page.route('**/api/login', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                success: true
            })
        });
    });

    await page.route('https://demo.test/', async route => {
        await route.fulfill({
            contentType: 'text/html',
            body: `
                <h1>Login Page</h1>
                <button id="login">Login</button>
                <p id="message"></p>

                <script>
                    document.querySelector('#login').onclick = async () => {
                        const response = await fetch('/api/login', {
                            method: 'POST'
                        });

                        const data = await response.json();

                        if (response.ok && data.success) {
                            document.querySelector('#message').textContent =
                                'Login successful';
                        }
                    };
                </script>
            `
        });
    });

    await page.goto('https://demo.test/');

    await page.getByRole('button', {
        name: 'Login'
    }).click();

    await expect(
        page.getByText('Login successful')
    ).toBeVisible();

    console.log('Test 2: Mocked login completed successfully.');

});


// Task 2 - Test 3: Block all image requests

test('Block all image requests @mock', async ({ page }) => {

    let blockedImages = 0;

    await page.route('**/*', async route => {

        if (route.request().resourceType() === 'image') {
            blockedImages++;

            console.log('Blocked image:', route.request().url());

            await route.abort();
        } else {
            await route.continue();
        }

    });

    await page.route('https://demo.test/', async route => {
        await route.fulfill({
            contentType: 'text/html',
            body: `
                <h1>Products</h1>
                <img src="/product1.png" alt="Product 1">
                <img src="/product2.png" alt="Product 2">
            `
        });
    });

    await page.goto('https://demo.test/');

    await expect(
        page.getByRole('heading', { name: 'Products' })
    ).toBeVisible();

    expect(blockedImages).toBe(2);

    console.log('Test 3: Total blocked images:', blockedImages);

});