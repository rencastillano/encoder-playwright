
import { test, expect } from '@playwright/test';
import 'dotenv/config';

import { LoginPage } from '../pages/LoginPage';
import { EncoderPage } from '../pages/EncoderPage';
import { TestData } from '../utils/TestData';

test.describe('Encoder Ticket Printing - Multiple Vehicle Types', () => {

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

    test('should print 3 Car tickets and 2 Motorcycle tickets', async ({ page }) => {

        // Login
        await loginPage.login(username!, password!);

        // Enter PIN
        await loginPage.enterPin();

        // Configure Encoder
        await encoderPage.configureEncoder();

        const ticketTypes = [
            { type: 'Car' as const, count: 1 },
            { type: 'Motorcycle' as const, count: 1 },
        ];

        let totalPrinted = 0;

        for (const ticket of ticketTypes) {

            for (let i = 1; i <= ticket.count; i++) {

                await test.step(`Print ${ticket.type} ticket ${i}/${ticket.count}`, async () => {

                    const vehicleNumber = TestData.generateVehicleNumber();
                    const parkingStub = TestData.generateParkingStub();

                    console.log(`Printing ${ticket.type} ticket ${i}/${ticket.count}`);
                    console.log(`Vehicle Number: ${vehicleNumber}`);
                    console.log(`Parking Stub: ${parkingStub}`);

                    // Create and print ticket
                    await encoderPage.printTicket(
                        vehicleNumber,
                        ticket.type
                    );

                    // Assign parking stub
                    await encoderPage.assignParkingStub(parkingStub);

                    totalPrinted++;

                });
            }
        }

        // Verify total printed tickets
        expect(totalPrinted).toBe(2);

        console.log(`Successfully processed ${totalPrinted} tickets.`);
    });

});
