
import { test, expect } from '@playwright/test';
import 'dotenv/config';

import { LoginPage } from '../pages/LoginPage';
import { EncoderPage } from '../pages/EncoderPage';
import { TestData } from '../utils/TestData';

test.describe('Encoder Login Happy Path', () => {

    let loginPage: LoginPage;
    let encoderPage: EncoderPage;

    const username = process.env.ENCODER_USERNAME;
    const password = process.env.ENCODER_PASSWORD;

    test.beforeEach(async ({ page }) => {

        if (!username || !password) {
            throw new Error('Encoder credentials are missing from .env');
        }

        loginPage = new LoginPage(page);
        encoderPage = new EncoderPage(page);

        await loginPage.navigate();
    });

    test('should login, configure Encoder and print parking ticket', async ({ page }) => {

        // Login
        await loginPage.login(username!, password!);

        // Enter PIN
        await loginPage.enterPin();

        // Configure Encoder
        await encoderPage.configureEncoder();

        // Generate random test data
        const vehicleNumber = TestData.generateVehicleNumber();
        const parkingStub = TestData.generateParkingStub();

        console.log(`Generated Vehicle Number: ${vehicleNumber}`);
        console.log(`Generated Parking Stub: ${parkingStub}`);

        // Create parking ticket
        await encoderPage.createParkingTicket(
            vehicleNumber,
            parkingStub
        );
    });

    test.afterEach(async ({ page }) => {
        loginPage.logout();
    });
});
