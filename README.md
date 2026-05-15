# Test Automation — Booking.com Car Rental & Restful API

Test suite for the Booking.com car rental flow and restful-api.dev public endpoints.
Built with Playwright + TypeScript.

---

## Stack

- Playwright
- TypeScript
- Page Object Model
- Custom fixtures

---

## Project Structure
playwright-test-task/
├── src/
│   ├── pages/
│   │   ├── base.page.ts
│   │   ├── carRental.page.ts
│   │   └── searchResults.page.ts
│   ├── fixtures/
│   │   └── ui.fixture.ts
│   ├── interfaces/
│   │   ├── carRental.interface.ts
│   │   └── api.interface.ts
│   ├── utils/
│   │   └── apiClient.ts
│   └── data/
│       └── testData.ts
├── tests/
│   ├── ui/
│   │   └── carRental.spec.ts
│   └── api/
│       └── objects.spec.ts
├── playwright.config.ts
└── tsconfig.json

---

## Setup

```bash
npm install
npx playwright install chromium firefox
```

---

## How to run

```bash
# all tests
npx playwright test

# ui only
npx playwright test --project=ui-tests

# api only
npx playwright test --project=api-tests

# with browser visible
npx playwright test --project=ui-tests --headed

# html report
npx playwright show-report
```

---

## UI Tests

Covers the car rental search flow on booking.com/cars.

Scenarios include valid searches with different locations, driver age boundary
values, negative cases like empty location, invalid age, past dates and special
characters in inputs.

Note: Booking.com may show CAPTCHA during automated runs. This is handled in
the test suite and does not cause failures.

---

## API Tests

Covers GET, POST and DELETE on https://api.restful-api.dev/objects.

Scenarios include creating objects with full and minimal payloads, fetching by
id, deleting and verifying removal, and negative cases like missing required
fields, invalid id formats and double delete.

---

## Notes

- Dates in test data are always generated relative to today so tests don't go stale
- Workers set to 2 locally, 4 on CI
- Retries enabled on CI only