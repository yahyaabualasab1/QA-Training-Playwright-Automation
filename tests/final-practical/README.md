# Final Practical — Advanced Test Suite

## Overview

The advanced suite combines the Playwright skills covered in Module 22. [Test specification](advanced-suite.spec.ts)

## Implemented Features

- Network interception and API mocking.
- Multi-browser testing: Chromium, Firefox, and WebKit.
- Automatic screenshots and video recording on failure.
- Tracing on the first retry.
- Mobile emulation: Pixel 5 and iPhone 12.
- Test tags: `@smoke`, `@mock`, and `@mobile`.

## Execution Results

| Project | Passed | Intentional assertion failures |
|---|---:|---:|
| Chromium | 5 | 1 |
| Firefox | 5 | 1 |
| WebKit | 5 | 1 |
| Mobile Chrome | 5 | 1 |
| Mobile Safari | 5 | 1 |
| **Total** | **25** | **5** |

- Total executions: 30.
- Duration: 2.2 minutes.
- Intentional failures: 5.
- Flaky tests: 0.
- Skipped tests: 0.

All functional tests passed across the five projects. The failure evidence test deliberately expected `Wrong Title` on a controlled page titled `Demo Store`, producing one intentional assertion failure per project. Firefox also reported `ENOSPC` while generating artifacts. This disk space error occurred separately from the assertion failures.

## Evidence

- [HTML report summary](evidence/html-report.png)
- [HTML report details, part 1](evidence/html-report2.png)
- [HTML report details, part 2](evidence/html-report3.png)
- [HTML report details, part 3](evidence/html-report4.png)
- [Failure screenshot](evidence/test-failed-1.png)
- [Failure video](evidence/video.webm) (WebM, 7.08 seconds, 800 × 450)
- [Trace Viewer screenshot](evidence/trace-viewer-report.png)

The complete HTML report is retained locally at `final-html-report/index.html`, relative to the repository root. The report directory is excluded from Git.

The original Chromium trace is readable and retained locally at `tests/final-practical/evidence/trace.zip`. It is excluded from Git because it contains local user-profile paths. The reviewed Trace Viewer screenshot shows the assertion and its expected and actual titles.

## Conclusion

The advanced test suite demonstrated all required Playwright features across five browser and device configurations.
