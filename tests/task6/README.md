# Task 6 — Trace Viewer

## Configuration

Tracing was enabled using `trace: 'on-first-retry'`.

The intentionally failing test from Task 4 was executed with `--retries=1`.

## Execution Results

- Initial run: Intentional failure (7.2 seconds).
- Retry #1: Intentional failure (7.3 seconds).
- Trace file: Successfully generated on the first retry.

## Trace Analysis

**Which step failed?**

`expect(page).toHaveTitle('Wrong Title')`

The actual title was `Swag Labs`.

**What was on screen at that moment?**

The SauceDemo login page was displayed.

**What network requests were observed?**

- 7 GET requests returned status 200.
- 2 POST requests returned status 401.

These requests were related to page loading and background activity. The failing assertion itself did not initiate a network request.

The failure was intentional and unrelated to the network errors.

## Evidence

The original trace archive is retained locally and excluded from Git because it contains request data. The token value in the published Trace Viewer screenshot is masked.

- [Trace Viewer Report](trace-viewer-report.png)
- [Network Report](network-report.png)
