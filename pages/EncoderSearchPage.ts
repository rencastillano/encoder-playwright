
import { Page, Locator, expect } from '@playwright/test';

export class EncoderSearchPage {

    readonly page: Page;

    // Locators
    readonly viewParkedVehicles: Locator;
    readonly inputParkingDetails: Locator;
    readonly searchTicket: Locator;
    readonly clickResult: Locator;
    readonly clickVisitHome: Locator;
    readonly viewUnpaidTicket: Locator;
    readonly plateNumber: Locator;

    constructor(page: Page) {
        this.page = page;

        // Search locators
        this.viewParkedVehicles =
            page.getByRole('button', { name: 'View Parked Vehicles' });

        this.inputParkingDetails =
            page.getByPlaceholder('Input Parking Details');

        this.searchTicket =
            page.getByRole('button', { name: 'Search' });

        this.clickResult =
            page.locator('.flex-grow.mb-3.text-3xl');

        // Ticket details locators
        this.clickVisitHome =
            page.getByRole('button', { name: 'Visit Home' });

        this.viewUnpaidTicket =
            page.getByText('UNPAID', { exact: true });

        this.plateNumber =
            page.locator('h1');
    }

    // Search Parking Ticket
    async searchParkingTicket(vehicleNumber: string): Promise<void> {

        await this.viewParkedVehicles.click();

        await expect(this.inputParkingDetails).toBeVisible();

        await this.inputParkingDetails.fill(vehicleNumber);

        await this.searchTicket.click();

        await expect(this.clickResult).toBeVisible({
            timeout: 15000
        });

        await this.clickResult.click();
    }

    // Validate and View Parking Ticket
    async viewSearchParkingTicket(vehicleNumber: string): Promise<void> {

        // Validate plate number
        await expect(this.plateNumber).toBeVisible({
            timeout: 15000
        });

        await expect(this.plateNumber).toHaveText(vehicleNumber, {
            timeout: 15000
        });

        // Validate unpaid status
        await expect(this.viewUnpaidTicket).toBeVisible({
            timeout: 15000
        });

        // Return to home
        await this.clickVisitHome.click();
    }

    // Complete Parking Ticket Search Workflow
    async viewParkingTicket(vehicleNumber: string): Promise<void> {

        await this.searchParkingTicket(vehicleNumber);

        await this.viewSearchParkingTicket(vehicleNumber);
    }
}
