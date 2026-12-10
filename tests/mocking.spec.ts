import { test } from '@playwright/test';

test('Mock API response', async ({ page }) => {

    await page.route('**/api/products**', async route => {

        await route.fulfill({

            status: 200,

            contentType: 'application/json',

            body: JSON.stringify([
                {
                    id: 1,
                    name: 'Mock Product',
                    price: 99.99
                }
            ])

        });

    });

});