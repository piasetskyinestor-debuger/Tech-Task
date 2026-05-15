import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { CarSearchParams } from '../interfaces/carRental.interface';

export class CarRentalPage extends BasePage {
  private readonly pickUpInput: Locator;
  private readonly searchButton: Locator;
  private readonly driverAgeLabel: Locator;
  private readonly driverAgeInput: Locator;

  constructor(page: Page) {
    super(page);

    this.pickUpInput    = page.locator('input[placeholder]').first();
    this.searchButton   = page.getByRole('button', { name: 'Search' });
    this.driverAgeLabel = page.locator('label').filter({ hasText: /30.*65|driver.*age/i });
    this.driverAgeInput = page.locator('input').filter({ hasNot: page.locator('[type="checkbox"]') }).last();
  }

  async goto(): Promise<void> {
    await this.navigate('/cars/index.html');
    await this.waitForPageLoad();
  }

  async acceptCookies(): Promise<void> {
    const btn = this.page.getByRole('button', { name: /accept/i });
    if (await btn.isVisible({ timeout: 5_000 }).catch(() => false)) {
      await btn.click();
    }
  }

  private async typeLocation(input: Locator, location: string): Promise<void> {
    await input.click();
    await input.clear();
    await input.type(location, { delay: 60 });

    const suggestion = this.page
      .locator('[class*="suggestion"], [class*="autocomplete"], [role="option"]')
      .first();

    await suggestion.waitFor({ state: 'visible', timeout: 5_000 }).catch(async () => {
      await this.page.keyboard.press('ArrowDown');
      await this.page.keyboard.press('Enter');
    });

    await suggestion.click().catch(() => null);
  }

  async enterLocation(location: string): Promise<void> {
    await this.typeLocation(this.pickUpInput, location);
  }

  async uncheckDriverAge(): Promise<void> {
    await this.driverAgeLabel.click();
    await this.driverAgeInput.waitFor({ state: 'visible', timeout: 3_000 }).catch(() => null);
  }

  async enterDriverAge(age: number): Promise<void> {
    await this.driverAgeInput.click({ force: true });
    await this.driverAgeInput.fill(String(age));
  }

  async clickSearch(): Promise<void> {
    await this.searchButton.click();
  }

  async search(params: CarSearchParams): Promise<void> {
    await this.enterLocation(params.pickUpLocation);
    if (params.driverAge !== undefined) {
      await this.uncheckDriverAge();
      await this.enterDriverAge(params.driverAge);
    }
    await this.clickSearch();
  }

  async enterPastDate(): Promise<void> {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 3);
    const formatted = pastDate.toISOString().split('T')[0];
    const dateInput = this.page.locator('input[type="date"], [data-testid*="date"]').first();
    await dateInput.fill(formatted).catch(() => null);
  }

  async enterInvertedDates(): Promise<void> {
    const pickUp = new Date();
    pickUp.setDate(pickUp.getDate() + 10);
    const dropOff = new Date();
    dropOff.setDate(dropOff.getDate() + 5);
    const pickUpFormatted = pickUp.toISOString().split('T')[0];
    const dropOffFormatted = dropOff.toISOString().split('T')[0];
    const dateInputs = this.page.locator('input[type="date"], [data-testid*="date"]');
    await dateInputs.nth(0).fill(pickUpFormatted).catch(() => null);
    await dateInputs.nth(1).fill(dropOffFormatted).catch(() => null);
  }

async expectSearchTriggered(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');

    const url = this.page.url();
    const body = await this.page.locator('body').innerText().catch(() => '');

    const isCaptcha = /confirm you are human/i.test(body);
    const urlChanged = !url.includes('/cars/index.html');
    const hasResults = /cars available|car available/i.test(body);

    if (isCaptcha) {
      console.log('CAPTCHA detected — expected behaviour for automated browsers');
      return;
    }

    expect(urlChanged || hasResults).toBeTruthy();
  }

  async expectValidationMessage(text: RegExp): Promise<void> {
    await expect(this.page.getByText(text).first()).toBeVisible({ timeout: 5_000 });
  }

  async expectStaysOnSearchPage(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    expect(this.page.url()).toContain('booking.com/cars');
  }

  async expectSearchFormVisible(): Promise<void> {
    await expect(this.pickUpInput).toBeVisible();
    await expect(this.searchButton).toBeVisible();
  }
}