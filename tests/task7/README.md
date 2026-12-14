# Task 7 — Mobile Emulation

## Configuration

Two mobile projects were added to `playwright.config.ts`:

- **Mobile Chrome:** Pixel 5 (Android).
- **Mobile Safari:** iPhone 12 (iOS).

## Practical Implementation

- Executed existing tests on both mobile projects.
- Created `mobile-tasks.spec.ts` to navigate to the Books category and verify product visibility.
- Compared desktop and mobile test results.

## Test Results

| Project | Passed | Failed |
|---|---:|---:|
| Android — Existing Tests | 11 | 1 |
| iPhone — Existing Tests | 11 | 1 |
| Desktop & Mobile Category Test | 3 | 0 |
| **Total** | **25** | **2** |

Both final failures were intentional. Initial disk space errors were resolved by freeing storage and using one worker.

No mobile-specific bugs were detected.

## Test Evidence

- [Android Report](android-report.png)
- [iPhone Report](iphone-report.png)
- [Category Test Report](category-test-report.png)

## Theory Question

**What is the difference between mobile emulation and testing on a real device?**

Mobile emulation simulates mobile device properties within a browser, while real device testing uses physical devices to verify actual hardware, operating system behavior, and performance.

Mobile emulation is faster but cannot completely replace real device testing.