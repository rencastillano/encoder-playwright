import { Page, Locator, expect } from '@playwright/test';
import { encoderData, EncoderData } from '../utils/ConfigurationData';

export class EncoderResetPinPage {

    readonly page: Page;

    // Locators
    readonly accountName: Locator;
    readonly resetPinCode: Locator;
    readonly continueBtn: Locator;
    readonly passwordField: Locator;
    readonly submitBtn: Locator;
    readonly doneButton: Locator;
    readonly backToMain: Locator;
    readonly successMsg: Locator;
    readonly vehicleNumber: Locator;

    constructor(page: Page) {
        this.page = page;

        // Search locators
        this.accountName =
            page.getByRole('button', { name: 'svta.en' });
        this.resetPinCode =
            page.getByRole('button', { name: 'Reset PIN' });
        this.continueBtn =
            page.getByRole('button', { name: 'Continue' });
        this.passwordField =
            page.getByRole('textbox', { name: 'Password' });
        this.submitBtn =
            page.getByRole('button', { name: 'Submit' });
        this.doneButton =
            page.getByRole('button', { name: 'Done' });
        this.backToMain =
            page.getByRole('button', { name: 'Back to main navigation' });
        this.successMsg = 
            page.getByRole('heading', { name: 'PIN successfully updated'});
        this.vehicleNumber =
            page.getByLabel('Vehicle Number');

        
    }
    async resetPin(){
        await this.accountName.click();
        await this.resetPinCode.click()
    }
    
    async enterPin(data: EncoderData = encoderData): Promise<void> {
    const pinFields = this.page.locator('input[maxlength="1"]');

    await pinFields.first().waitFor({ state: 'visible' });

    await expect(pinFields).toHaveCount(data.resetPinCode.length);

    for (let i = 0; i < data.resetPinCode.length; i++) {
        await pinFields.nth(i).fill(data.resetPinCode[i]);
    }
    await this.continueBtn.click();
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordField.fill(password);
        await this.submitBtn.click();
        await expect(this.successMsg).toBeVisible({
            timeout:5000
        })
        await this.doneButton.click();
    }

    async backToHomePage(){
        await this.accountName.click();
        await this.resetPinCode.click()
        await this.backToMain.click();
        await expect(this.vehicleNumber).toBeVisible();
    }
}