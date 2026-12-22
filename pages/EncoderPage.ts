
import { Page, Locator, expect } from '@playwright/test';
import { encoderData, EncoderData } from '../utils/ConfigurationData';

export class EncoderPage {
    readonly page: Page;

    // Configuration locators
    readonly parentCompany: Locator;
    readonly mallName: Locator;
    readonly addressLine1: Locator;
    readonly addressLine2: Locator;
    readonly addressLine3: Locator;
    readonly vatRegTin: Locator;
    readonly ptuNumber: Locator;
    readonly confirmPtuNumber: Locator;
    readonly terminalCode: Locator;
    readonly confirmInstallationButton: Locator;

    // Ticket locators
    readonly vehicleNumber: Locator;
    readonly motorcycleButton: Locator;
    readonly carButton: Locator;
    readonly confirmButton: Locator;
    readonly saveAndPrintButton: Locator;
    readonly confirmAssignStubButton: Locator;

    // Parking stub locators
    readonly parkingStubEntry: Locator;
    readonly assignAndSaveButton: Locator;
    readonly okButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Configuration
        this.parentCompany = page.locator('#parent-company');
        this.mallName = page.locator('#mall-name');
        this.addressLine1 = page.locator('#address-line-1');
        this.addressLine2 = page.locator('#address-line-2');
        this.addressLine3 = page.locator('#address-line-3');
        this.vatRegTin = page.locator('#vat-reg-tin');
        this.ptuNumber = page.locator('#ptu-number');
        this.confirmPtuNumber = page.locator('#confirm-ptu-number');
        this.terminalCode = page.locator('#terminal-code');

        this.confirmInstallationButton =
            page.getByRole('button', { name: 'Confirm Installation' });

        // Ticket
        this.vehicleNumber = page.locator('#vehicleNumber');

        this.motorcycleButton =
            page.getByRole('button', { name: 'Motorcycle' });

        this.carButton =
            page.getByRole('button', { name: 'Car' });

        this.confirmButton = page.getByRole('button', {name: 'Confirm'});

        this.saveAndPrintButton =
            page.getByRole('button', { name: 'Save and Print Ticket' });

        this.confirmAssignStubButton =
            page.getByRole('button', {
                name: 'Confirm and Assign Parking Stub',
                exact: true
            });

        // Parking stub
        this.parkingStubEntry = page.locator('#parkingStubEntry');

        this.assignAndSaveButton =
            page.getByRole('button', { name: 'Assign and Save' });

        this.okButton =
            page.getByRole('button', {
                name: 'Ok',
                exact: true
            });

    }

    // Configure Encoder
    async configureEncoder(data: EncoderData = encoderData): Promise<void> {
    await this.parentCompany.fill(data.parentCompany);
    await this.mallName.fill(data.mallName);
    await this.addressLine1.fill(data.addressLine1);
    await this.addressLine2.fill(data.addressLine2);
    await this.addressLine3.fill(data.addressLine3);
    await this.vatRegTin.fill(data.vatRegTin);
    await this.ptuNumber.fill(data.ptuNumber);
    await this.confirmPtuNumber.fill(data.confirmPtuNumber);
    await this.terminalCode.fill(data.terminalCode);

    await this.confirmInstallationButton.click();
    await expect(this.vehicleNumber).toBeVisible({ timeout: 15000 });
}

    // Select vehicle type
    async selectVehicleType(type: 'Car' | 'Motorcycle'): Promise<void> {
        if (type === 'Car') {
            await this.carButton.click();
        } else {
            await this.motorcycleButton.click();
        }
    }

    // Print parking ticket
    async printTicket(
        vehicleNumber: string,
        type: 'Car' | 'Motorcycle' = 'Motorcycle'
    ): Promise<void> {

        // 1. Enter vehicle number
        await this.vehicleNumber.fill(vehicleNumber);

        // 2. Select Car or Motorcycle
        await this.selectVehicleType(type);

        // 3. Save and Print Ticket
        await expect(this.saveAndPrintButton).toBeEnabled();
        await this.saveAndPrintButton.click();
        
        //4. Printing confirmation
        await this.confirmButton.click();
    }

    // Assign parking stub
    async assignParkingStub(stubNumber: string): Promise<void> {

        // 6. Enter parking stub
        await this.parkingStubEntry.fill(stubNumber);

        // 7. Assign and Save
        await expect(this.assignAndSaveButton).toBeEnabled();
        await this.assignAndSaveButton.click();

        // 8. Click OK and wait for completion
        await expect(this.okButton).toBeVisible({
            timeout: 20000
        });

        await this.okButton.click();

        await expect(this.okButton).toBeHidden({
            timeout: 15000
        });
    }

    // Complete parking ticket workflow
    async createParkingTicket(
        vehicleNumber: string,
        stubNumber: string,
        type: 'Car' | 'Motorcycle' = 'Motorcycle'
    ): Promise<void> {

        await this.printTicket(vehicleNumber, type);
        await this.assignParkingStub(stubNumber);
    }
}
