
import { Page, Locator, expect } from '@playwright/test';
import { encoderData, EncoderData } from '../utils/ConfigurationData';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly nextButton: Locator;
    readonly loginButton: Locator;
    readonly logoutBtn: Locator;

    constructor(page: Page) {
        this.page = page;

        // Login locators
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');

        this.nextButton = page.getByRole('button', { name: 'Next' });
        this.loginButton = page.getByRole('button', { name: 'Login' });

        
        this.logoutBtn = page.locator('#logout-btn')
    }

    async navigate(): Promise<void> {
        await this.page.goto('/login/');
    }

    async enterUsername(username: string): Promise<void> {
        await this.usernameInput.fill(username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async clickNext(): Promise<void> {
        await this.nextButton.click();
    }

   async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.clickNext();

    await this.passwordInput.waitFor({ state: 'visible' });
    await this.enterPassword(password);
    await this.loginButton.click();

    // Wait for the next screen after password authentication.
    await this.page.waitForLoadState('domcontentloaded').catch(() => {});
}
    async enterPin(data: EncoderData = encoderData): Promise<void> {
        const pinFields = this.page.locator('input[maxlength="1"]');
    
        await pinFields.first().waitFor({ state: 'visible' });
    
        await expect(pinFields).toHaveCount(data.setPinCode.length);
    
        for (let i = 0; i < data.setPinCode.length; i++) {
            await pinFields.nth(i).fill(data.setPinCode[i]);
        }
        await this.loginButton.click();
        }
    async logout(){
    await this.logoutBtn.click();
}

}
