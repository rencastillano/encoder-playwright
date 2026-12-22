import { test, expect } from '@playwright/test';
import 'dotenv/config';

import { LoginPage } from '../pages/LoginPage';
import { EncoderPage } from '../pages/EncoderPage';
import { EncoderResetPinPage } from '../pages/ResetPinCode';

const username = process.env.ENCODER_USERNAME;
const password = process.env.ENCODER_PASSWORD;

test.describe('Reset Pin Code', () => {

    test.beforeEach(async ({ page }) => {
        if (!username || !password) {
            throw new Error('Encoder credentials are missing from .env');
        }

        const loginPage = new LoginPage(page);
        await loginPage.navigate();
    });

    test('Login', async ({ page }) => {

        // Initialize Page Objects
        const loginPage = new LoginPage(page);
        const encoderPage = new EncoderPage(page);
        const resetPinPage = new EncoderResetPinPage(page);

        // Login and configuration
        await loginPage.login(username!, password!);
        await loginPage.enterPin();
        await encoderPage.configureEncoder();

        //Reset Pin Code
        await resetPinPage.resetPin();
        await resetPinPage.enterPin();
        await resetPinPage.enterPassword(password!);
        await resetPinPage.backToHomePage();
        
        

    });
});