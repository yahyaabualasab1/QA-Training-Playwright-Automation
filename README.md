# Playwright Automation Advanced

**ITG QA Engineering Training Program · Week 12 · Module 22**

## Project Overview

This TypeScript project contains practical Playwright automation exercises completed during the ITG QA Engineering Training Program. It demonstrates network inspection, API response mocking, testing across desktop browsers, screenshot capture, and video recording on failure.

The repository contains completed work for Tasks 1–7 and the Final Practical. Review Questions are pending.

## Training Objectives

- Observe and analyze browser network requests and responses.
- Simulate successful and failed API responses and block image requests.
- Execute tests across Chromium, Firefox, and WebKit.
- Capture full-page and element screenshots and preserve automatic failure evidence.
- Record video and retain it when a test fails.
- Use the Trace Viewer to inspect a failed assertion and review network activity.
- Continue with mobile emulation in a future task.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| TypeScript | Test implementation and typed browser APIs |
| Playwright Test | Test execution, assertions, routing, and reports |
| Chromium, Firefox, WebKit | Desktop browser coverage and mobile emulation through Mobile Chrome and Mobile Safari |
| Node.js and npm | Runtime and dependency management |
| Git and GitHub | Version control and training evidence |

The installed dependency versions are recorded in [package-lock.json](package-lock.json). Browser projects and shared options are defined in [playwright.config.ts](playwright.config.ts).

## Project Structure

```text
.
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tests/
│   ├── example.spec.ts
│   ├── network.spec.ts
│   ├── mocking.spec.ts
│   ├── screenshots.spec.ts
│   ├── task1/
│   │   └── network-analysis.spec.ts
│   ├── task2/
│   │   └── mocking-tasks.spec.ts
│   ├── task3/
│   │   ├── README.md
│   │   ├── multi-browser-report.png
│   │   └── multi-browser-report2.png
│   ├── task4/
│   │   └── screenshots-tasks.spec.ts
│   ├── task5/
│   │   ├── README.md
│   │   └── video.webm
│   ├── task6/
│   │   ├── README.md
│   │   ├── trace-viewer-report.png
│   │   └── network-report.png
│   ├── task7/
│   │   ├── README.md
│   │   ├── mobile-tasks.spec.ts
│   │   ├── android-report.png
│   │   ├── iphone-report.png
│   │   └── category-test-report.png
│   └── final-practical/
│       ├── README.md
│       ├── advanced-suite.spec.ts
│       └── evidence/
└── screenshots/
    ├── screenshot.png
    └── task4/
        ├── homepage.png
        ├── search-results.png
        ├── product-page.png
        ├── login-button.png
        └── test-failed-1.png
```

Generated `node_modules/`, `test-results/`, and `playwright-report/` directories are excluded from version control. Selected screenshot evidence is preserved under `screenshots/` and `tests/task3/`, and the Task 5 recording is preserved under `tests/task5/`.

## Installation and Setup

Install Node.js 20 or later, npm, and Git. Use an environment supported by the installed Playwright version, with any required browser system dependencies available.

```bash
git clone https://github.com/yahyaabualasab1/QA-Training-Playwright-Automation.git
cd QA-Training-Playwright-Automation
npm ci
npx playwright install
```

On Linux environments that require browser system dependencies, use `npx playwright install --with-deps` instead of the final command.

Tests that visit Playwright documentation, Sauce Demo, or Demo Web Shop require internet access. The Task 2 practical tests serve their demonstration pages and API responses through Playwright route mocks.

## Test Execution Commands

Run these commands from the project root. The project has no custom npm test scripts, so use the Playwright CLI directly.

| Action | Command |
| --- | --- |
| Run the full current suite across all configured browsers | `npx playwright test` |
| Run Chromium only | `npx playwright test --project=chromium` |
| Run Firefox only | `npx playwright test --project=firefox` |
| Run WebKit only | `npx playwright test --project=webkit` |
| Run the Task 7 category test on desktop Chromium and both mobile projects | `npx playwright test tests/task7/mobile-tasks.spec.ts --project=chromium --project="Mobile Chrome" --project="Mobile Safari"` |
| Run Task 1 on Chromium | `npx playwright test tests/network.spec.ts tests/task1/ --project=chromium` |
| Run Task 2 on Chromium | `npx playwright test tests/mocking.spec.ts tests/task2/ --project=chromium` |
| Run the three Task 2 practical tests | `npx playwright test tests/task2/ --project=chromium` |
| Run Task 4 practical tests on Chromium | `npx playwright test tests/task4/ --project=chromium` |
| Reproduce the Task 5 recording with the intentional failure | `npx playwright test tests/task4/screenshots-tasks.spec.ts --project=chromium --grep "Intentional failure screenshot"` |
| Run the standalone manual screenshot example | `npx playwright test tests/screenshots.spec.ts --project=chromium` |
| Run with a visible browser | `npx playwright test --project=chromium --headed` |
| Open the latest local HTML report | `npx playwright show-report` |

To reproduce the scope of the recorded Task 3 results, select the eight tests and the three desktop projects.

```bash
npx playwright test tests/example.spec.ts tests/network.spec.ts tests/mocking.spec.ts tests/task1/ tests/task2/ --project=chromium --project=firefox --project=webkit
```

Task 3 uses the shared browser projects; its folder contains documentation and report screenshots rather than a separate test specification. Running the entire current suite also includes the later Task 4 screenshot tests and therefore has a different test count.

## Training Progress

- [x] **Task 1: Network Interception — Completed.** [Request and response logging](tests/network.spec.ts); [network analysis](tests/task1/network-analysis.spec.ts).
- [x] **Task 2: Mocking API Responses — Completed.** [API mocking example](tests/mocking.spec.ts); [three practical mocking tests](tests/task2/mocking-tasks.spec.ts).
- [x] **Task 3: Multi-Browser Testing — Completed.** [Results and evidence](tests/task3/README.md); [browser configuration](playwright.config.ts).
- [x] **Task 4: Screenshots in Tests — Completed.** [Manual screenshot example](tests/screenshots.spec.ts); [practical screenshot tests](tests/task4/screenshots-tasks.spec.ts).
- [x] **Task 5: Video Recording — Completed.** [Task 5 implementation and verification](tests/task5/README.md) and [recorded video](tests/task5/video.webm).
- [x] **Task 6: Trace Viewer — Completed.** [Retry and trace analysis](tests/task6/README.md), [Trace Viewer report](tests/task6/trace-viewer-report.png), and [network report](tests/task6/network-report.png).
- [x] **Task 7: Mobile Emulation — Completed.** [Mobile emulation results](tests/task7/README.md) and [category test](tests/task7/mobile-tasks.spec.ts).
- [x] **Final Practical Part — Completed.** [Advanced test suite](tests/final-practical/advanced-suite.spec.ts) and [results and evidence](tests/final-practical/README.md).
- [ ] **Review Questions — Pending.**

## Test Execution Results

These are the recorded training results, not the output of a new execution performed for this documentation update.

| Task | Recorded result |
| --- | --- |
| Task 1 — Network Interception | Network requests and responses were successfully recorded and analyzed. |
| Task 2 — Mocking API Responses | All three practical mocking tests passed successfully: failed API response, successful login response, and image blocking. |
| Task 3 — Multi-Browser Testing | All 24 test executions passed across Chromium, Firefox, and WebKit in **32.4 seconds**; **0 failed**. |
| Task 4 — Screenshots in Tests | **2 tests passed and 1 intentionally failed in 10.6 seconds.** Manual and automatic screenshots were successfully saved. |
| Task 5 — Video Recording | The Chromium test intentionally failed in **7.8 seconds**. The expected title was `Wrong Title` and the actual title was `Swag Labs`. The screenshot and video were saved successfully. The **7.32-second WebM** recording at **800 × 450** was verified. |
| Task 6 — Trace Viewer | The initial run intentionally failed in **7.2 seconds** and the first retry intentionally failed in **7.3 seconds**. The trace was generated on that retry. **7 GET** requests returned **200** and **2 POST** requests returned **401**. The assertion failed because the intentionally incorrect expected title `Wrong Title` differed from `Swag Labs`. |
| Task 7 — Mobile Emulation | **27 selected final executions**, with **25 passed**, **2 intentional failures**, **0 unexpected failures**, and **0 confirmed mobile-specific bugs**. |
| Final Practical — Advanced Test Suite | **30 executions** in **2.2 minutes**. All functional tests passed across Chromium, Firefox, WebKit, Mobile Chrome, and Mobile Safari. The report recorded **25 passed**, **5 intentional assertion failures**, **0 flaky**, and **0 skipped**. Firefox separately reported `ENOSPC` during artifact generation. |

Task 3 browser breakdown:

| Browser | Passed | Failed |
| --- | ---: | ---: |
| Chromium | 8 | 0 |
| Firefox | 8 | 0 |
| WebKit | 8 | 0 |
| **Total** | **24** | **0** |

Task 3 evidence: [report overview](tests/task3/multi-browser-report.png) and [additional report results](tests/task3/multi-browser-report2.png).

Task 4 evidence:

- [Standalone manual screenshot](screenshots/screenshot.png)
- [Homepage](screenshots/task4/homepage.png)
- [Search results](screenshots/task4/search-results.png)
- [Product page](screenshots/task4/product-page.png)
- [Login button element](screenshots/task4/login-button.png)
- [Automatic failure screenshot](screenshots/task4/test-failed-1.png)

Task 7 results by project and selection

| Selection | Passed | Intentional failures |
| --- | ---: | ---: |
| Android (Mobile Chrome, Pixel 5) | 11 | 1 |
| iPhone (Mobile Safari, iPhone 12) | 11 | 1 |
| Category test (desktop Chromium and both mobile projects) | 3 | 0 |
| **Total** | **25** | **2** |

The initial disk space error was an environment failure. Freeing storage and using one worker resolved it before the counted final runs. [Android report](tests/task7/android-report.png), [iPhone report](tests/task7/iphone-report.png), and [category test report](tests/task7/category-test-report.png).

## Important Testing Notes

**The intentionally failing Task 4 test is required to demonstrate automatic screenshots on failure. It is not an application defect.** The test deliberately expects the page title `Wrong Title`, which does not match the actual page title. The assertion remains intentionally incorrect.

The shared configuration enables `screenshot: 'only-on-failure'`. Playwright writes automatic failure screenshots under the ignored `test-results/` directory; the existing Chromium failure screenshot was copied to `screenshots/task4/test-failed-1.png` as committed evidence.

The shared configuration also enables `video: 'retain-on-failure'`. Playwright records during the test, keeps the video for failed tests, and discards it for successful tests. Generated videos stay under `test-results/`. The Task 5 recording was copied to a tracked location as evidence. [Recorded Chromium failure](tests/task5/video.webm)

Commands that include the intentional failure return a failing test exit status. Task 4 can produce one intentional failure per selected project. The recorded three-test Task 4 result is separate from the earlier 24-execution Task 3 run.

Manual screenshot tests use fixed output paths. Running them again overwrites those files, and parallel browser executions can target the same paths. Use a single browser project when regenerating manual evidence.

Execution times and live-site behavior can vary with network conditions, browser versions, and machine resources. Preserve the recorded results as historical training evidence.

The Task 6 trace archive is stored locally and excluded from Git because it contains request data. The published screenshots preserve the assertion and network evidence.

The full Final Practical HTML report and original Chromium trace are retained locally. Reviewed screenshots and the failure video are linked in the [Final Practical results](tests/final-practical/README.md).

Review Questions remain pending.
