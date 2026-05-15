# Test Automation — Booking.com Car Rental & RESTful API

Automated test suite for:

- Booking.com car rental flow
- Public REST API endpoints from restful-api.dev

Built with Playwright and TypeScript using the Page Object Model (POM) architecture and custom fixtures.

---

# Tech Stack

- Playwright
- TypeScript
- Page Object Model (POM)
- Custom Fixtures
- REST API Testing

---

# Project Structure

```text
playwright-test-task/
├── src/
│   ├── pages/
│   │   ├── base.page.ts
│   │   ├── carRental.page.ts
│   │   └── searchResults.page.ts
│   │
│   ├── fixtures/
│   │   └── ui.fixture.ts
│   │
│   ├── interfaces/
│   │   ├── carRental.interface.ts
│   │   └── api.interface.ts
│   │
│   ├── utils/
│   │   └── apiClient.ts
│   │
│   └── data/
│       └── testData.ts
│
├── tests/
│   ├── ui/
│   │   └── carRental.spec.ts
│   │
│   └── api/
│       └── objects.spec.ts
│
├── playwright.config.ts
└── tsconfig.json
```

---

# Installation

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install chromium firefox
```

---

# Running Tests

Run all tests:

```bash
npx playwright test
```

Run UI tests only:

```bash
npx playwright test --project=ui-tests
```

Run API tests only:

```bash
npx playwright test --project=api-tests
```

Run tests in headed mode:

```bash
npx playwright test --project=ui-tests --headed
```

Open HTML report:

```bash
npx playwright show-report
```

---

# UI Test Coverage

Tests cover the Booking.com car rental search flow.

## Scenarios

### Positive Cases

- Valid car rental searches
- Different pickup locations
- Driver age boundary values

### Negative Cases

- Empty location input
- Invalid driver age
- Past pickup dates
- Special characters in search fields

## CAPTCHA Handling

Booking.com may occasionally display CAPTCHA during automated execution.

The framework handles this behavior gracefully and prevents false test failures.

---

# API Test Coverage

API tests target:

```text
https://api.restful-api.dev/objects
```

## Covered Operations

- GET
- POST
- DELETE

## Scenarios

### Positive Cases

- Create object with full payload
- Create object with minimal payload
- Fetch object by ID
- Delete object
- Verify deleted object is removed

### Negative Cases

- Missing required fields
- Invalid object ID format
- Double delete validation

---

# Framework Features

- Dynamic test data generation
- Reusable API client
- Strong TypeScript typing with interfaces
- Page Object Model architecture
- Custom Playwright fixtures
- CI-friendly configuration
- Automatic retries on CI

---

# Notes

- Dates are generated dynamically relative to the current date to avoid stale test data
- Workers configuration:
  - Local: `2`
  - CI: `4`
- Retries enabled only in CI environment

---

# Example Commands

```bash
# Run specific test file
npx playwright test tests/ui/carRental.spec.ts

# Run tests in debug mode
npx playwright test --debug

# Run with trace enabled
npx playwright test --trace on
```

---

# Author

Test Automation Framework built with Playwright + TypeScript.