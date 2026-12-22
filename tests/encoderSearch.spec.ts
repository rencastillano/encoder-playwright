
import { test } from '@playwright/test';
import 'dotenv/config';

import { LoginPage } from '../pages/LoginPage';
import { EncoderPage } from '../pages/EncoderPage';
import { EncoderSearchPage } from '../pages/EncoderSearchPage';
import { TestData } from '../utils/TestData';

const username = process.env.ENCODER_USERNAME;
const password = process.env.ENCODER_PASSWORD;

test.describe('Encoder Search Ticket', () => {

    test.beforeEach(async ({ page }) => {
        if (!username || !password) {
            throw new Error('Encoder credentials are missing from .env');
        }

        const loginPage = new LoginPage(page);
        await loginPage.navigate();
    });

    test('should create a parking ticket and verify it through search', async ({ page }) => {

        // Initialize Page Objects
        const loginPage = new LoginPage(page);
        const encoderPage = new EncoderPage(page);
        const encoderSearch = new EncoderSearchPage(page);

        // Generate test data
        const vehicleNumber = TestData.generateVehicleNumber();
        const parkingStub = TestData.generateParkingStub();

        console.log(`Vehicle Number: ${vehicleNumber}`);
        console.log(`Parking Stub: ${parkingStub}`);

        // Login and authenticate
        await loginPage.login(username!, password!);
        await loginPage.enterPin('123456');

        // Configure Encoder
        await encoderPage.configureEncoder();

        // Create parking ticket
        await encoderPage.createParkingTicket(
            vehicleNumber,
            parkingStub
        );

        // Search and verify parking ticket
        await encoderSearch.viewParkingTicket(vehicleNumber);
    });
});
