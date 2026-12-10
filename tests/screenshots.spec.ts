import { test } from '@playwright/test';

test('Manual screenshot', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.screenshot({
        path: 'screenshots/screenshot.png',
        fullPage: true
    });

});