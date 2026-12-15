# Module 22 — Review Questions

## Q1: What Playwright method intercepts a network request?

`page.route()` is used to intercept, modify, mock, or block network requests.

## Q2: What is the difference between route.fulfill() and route.abort()?

- `route.fulfill()`: Returns a custom or mocked response.
- `route.abort()`: Blocks the network request.

## Q3: What does trace: 'on-first-retry' mean?

Playwright records a trace only during the first retry of a failed test, not during the initial execution.

## Q4: How do you run tests only on Firefox in Playwright?

```bash
npx playwright test --project=firefox
```

## Q5: What is the Playwright Trace Viewer used for?

It is used to debug tests by reviewing execution steps, page snapshots, network requests, console logs, and error details.

## Q6: True or False: Mobile emulation in Playwright tests on a real iOS device.

**False.** Playwright simulates mobile device properties within a browser rather than using a real physical iOS device.

## Q7: What does screenshot: 'only-on-failure' do?

It automatically captures and saves screenshots when tests fail.

## Q8: What device name would you use to emulate an iPhone 12 in Playwright?

```typescript
devices['iPhone 12']
```

This predefined device configuration emulates the iPhone 12 browser environment.