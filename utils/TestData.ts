
import { randomInt } from 'node:crypto';
export class TestData {

     static generateVehicleNumber(): string {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const digits = '0123456789';

    let out = 'TEST';
    for (let i = 0; i < 3; i++) out += letters[randomInt(letters.length)];
    for (let i = 0; i < 4; i++) out += digits[randomInt(digits.length)];
    return out;
    }

    static generateParkingStub(length: number = 7): string {
        let result = '';

        for (let i = 0; i < length; i++) {
            result += Math.floor(Math.random() * 10);
        }

        return result;
    }
}
