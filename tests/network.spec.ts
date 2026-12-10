import { test } from '@playwright/test';

test('Log all network requests', async ({ page }) => {

    page.on('request', request => {
        console.log(`>> ${request.method()} ${request.url()}`);
    });

    page.on('response', response => {
        console.log(`<< ${response.status()} ${response.url()}`);
    });

    await page.goto('https://www.saucedemo.com/');

});
