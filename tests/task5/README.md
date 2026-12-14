# Task 5 — Video Recording

## Configuration

Video recording was enabled in `playwright.config.ts` using:

```typescript
video: 'retain-on-failure',
```

## Practical Implementation

The intentionally failing test from Task 4 was executed on Chromium to verify automatic video recording.

## Execution Results

| Property | Result |
|---|---|
| Browser | Chromium |
| Test duration | 7.8 seconds |
| Expected title | Wrong Title |
| Actual title | Swag Labs |
| Test result | Intentionally failed |
| Screenshot | Successfully saved |
| Video recording | Successfully saved |

## Video Evidence

[Recorded test video](video.webm)

## Theory Question

**In what scenarios would you enable video for ALL tests (not just failures)?**

I would enable video recording for all tests when:

- Demonstrating automated test execution.
- Providing visual evidence of successful and failed tests.
- Documenting critical user journeys.
- Investigating unexpected or intermittent application behavior.
- Reviewing test execution for training and debugging purposes.

However, recording all tests requires more storage space. Therefore, retaining videos only on failure is more suitable for routine automated testing.

## Conclusion

Playwright successfully recorded and retained the video of the intentionally failing test using the `retain-on-failure` configuration.
## Video Verification

The recorded video was successfully reviewed and verified. It captured the SauceDemo login page during the intentionally failing test.

- Video format: WebM
- Video duration: 7.32 seconds
- Resolution: 800 × 450
- Verification result: Successful

The video correctly captured the browser state during the failed test. The assertion failure details were available in the Playwright HTML report.