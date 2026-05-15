import { test as base } from '@playwright/test';
import { CarRentalPage } from '../pages/carRental.page';

type UiFixtures = {
  carRentalPage: CarRentalPage;
};

export const test = base.extend<UiFixtures>({
  carRentalPage: async ({ page }, use) => {
    const carRentalPage = new CarRentalPage(page);
    await carRentalPage.goto();
    await use(carRentalPage);
  },


});

export { expect } from '@playwright/test';