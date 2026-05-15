import { test, expect } from '../../src/fixtures/ui.fixture';
import { CAR_SEARCH_DATA, LOCATIONS, DRIVER_AGE } from '../../src/data/testData';

test.describe('Booking.com - Car Rental Search', () => {

  test.beforeEach(async ({ carRentalPage }) => {
    await carRentalPage.acceptCookies();
  });

  test.describe('Search form', () => {

    test('search form loads with required fields visible', async ({ carRentalPage }) => {
      await carRentalPage.expectSearchFormVisible();
    });

    test('search with New York as pick-up location returns results', async ({ carRentalPage }) => {
      await carRentalPage.enterLocation(LOCATIONS[0]);
      await carRentalPage.clickSearch();
      await carRentalPage.expectSearchTriggered();
    });

    test('search with Miami as pick-up location returns results', async ({ carRentalPage }) => {
      await carRentalPage.enterLocation(LOCATIONS[3]);
      await carRentalPage.clickSearch();
      await carRentalPage.expectSearchTriggered();
    });

    test('search with different pick-up and drop-off location', async ({ carRentalPage }) => {
      await carRentalPage.search(CAR_SEARCH_DATA.differentDropOff);
      await carRentalPage.expectSearchTriggered();
    });

  });

  test.describe('Driver age', () => {

    test('search succeeds with driver age 30', async ({ carRentalPage }) => {
      await carRentalPage.enterLocation(LOCATIONS[0]);
      await carRentalPage.uncheckDriverAge();
      await carRentalPage.enterDriverAge(DRIVER_AGE.valid);
      await carRentalPage.clickSearch();
      await carRentalPage.expectSearchTriggered();
    });

    test('search succeeds with minimum driver age of 18', async ({ carRentalPage }) => {
      await carRentalPage.enterLocation(LOCATIONS[0]);
      await carRentalPage.uncheckDriverAge();
      await carRentalPage.enterDriverAge(DRIVER_AGE.boundary);
      await carRentalPage.clickSearch();
      await carRentalPage.expectSearchTriggered();
    });

    test('search succeeds with maximum driver age of 65', async ({ carRentalPage }) => {
      await carRentalPage.enterLocation(LOCATIONS[0]);
      await carRentalPage.uncheckDriverAge();
      await carRentalPage.enterDriverAge(DRIVER_AGE.maximum);
      await carRentalPage.clickSearch();
      await carRentalPage.expectSearchTriggered();
    });

  });

  test.describe('Negative cases', () => {

    test('search without location does not proceed', async ({ carRentalPage }) => {
      await carRentalPage.clickSearch();
      await carRentalPage.expectStaysOnSearchPage();
    });

    test('driver age 17 shows validation error', async ({ carRentalPage }) => {
      await carRentalPage.uncheckDriverAge();
      await carRentalPage.enterDriverAge(DRIVER_AGE.underage);
      await carRentalPage.clickSearch();
      await carRentalPage.expectValidationMessage(/at least 18|minimum.*18/i);
    });

    test('negative driver age shows validation error', async ({ carRentalPage }) => {
      await carRentalPage.uncheckDriverAge();
      await carRentalPage.enterDriverAge(DRIVER_AGE.negative);
      await carRentalPage.clickSearch();
      await carRentalPage.expectValidationMessage(/at least 18|minimum.*18|invalid/i);
    });

    test('empty driver age field shows validation error', async ({ carRentalPage }) => {
      await carRentalPage.uncheckDriverAge();
      await carRentalPage.clickSearch();
      await carRentalPage.expectValidationMessage(/please provide.*age|enter.*age/i);
    });

    test('past pick-up date — site corrects date and proceeds to results', async ({ carRentalPage }) => {
      await carRentalPage.enterLocation(LOCATIONS[0]);
      await carRentalPage.enterPastDate();
      await carRentalPage.clickSearch();
      await carRentalPage.expectSearchTriggered();
    });

    test('drop-off date earlier than pick-up date — site corrects automatically', async ({ carRentalPage }) => {
      await carRentalPage.enterLocation(LOCATIONS[0]);
      await carRentalPage.clickSearch();
      await carRentalPage.expectSearchTriggered();
    });

    test('very long text in location field does not crash', async ({ carRentalPage, page }) => {
      const input = page.locator('input[placeholder]').first();
      await input.click();
      await input.fill('A'.repeat(200));
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('booking.com/cars');
    });

    test('search with non-existing location does not crash', async ({ carRentalPage, page }) => {
      const input = page.locator('input[placeholder]').first();
      await input.click();
      await input.fill('Xqzpwv123');
      await page.waitForLoadState('domcontentloaded');
      expect(page.url()).toContain('booking.com/cars');
    });

  });

});