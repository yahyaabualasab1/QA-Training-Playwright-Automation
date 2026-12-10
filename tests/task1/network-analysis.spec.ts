import { test } from '@playwright/test';

test('Answer Task 1 practical questions', async ({ page }) => {

    let requestCount = 0;

    page.on('request', () => {
        requestCount++;
    });

    await page.goto('https://www.saucedemo.com/');

    // Q1: How many network requests are made
    // when loading the homepage?

    console.log(
        'Q1: How many network requests are made when loading the homepage?'
    );

    console.log(`Answer: ${requestCount} network requests.`);


    // Q2: What is the largest resource?

    const resources = await page.evaluate(() => {
        return performance.getEntriesByType('resource')
            .map(entry => {
                const resource = entry as PerformanceResourceTiming;

                return {
                    url: resource.name,
                    size: resource.encodedBodySize
                };
            });
    });

    resources.sort((a, b) => b.size - a.size);

    console.log('Q2: What is the largest resource?');

    if (resources.length > 0 && resources[0].size > 0) {
        console.log(`Answer: ${resources[0].url}`);
        console.log(`Size: ${resources[0].size} bytes`);
    } else {
        console.log('Answer: Resource size is unavailable.');
    }
await page.waitForTimeout(5000);
});
