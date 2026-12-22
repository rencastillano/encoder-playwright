export interface EncoderData {
    parentCompany: string;
    mallName: string;
    addressLine1: string;
    addressLine2: string;
    addressLine3: string;
    vatRegTin: string;
    ptuNumber: string;
    confirmPtuNumber: string;
    terminalCode: string;
    setPinCode: string;
    resetPinCode: string;
}

export const encoderData: EncoderData = {
    parentCompany: 'sm prime holdings, inc.',
    mallName: 'smbf',
    addressLine1: 'bf homes',
    addressLine2: 'paranaque',
    addressLine3: 'metro manila',
    vatRegTin: '12345678901',
    ptuNumber: '1234567890',
    confirmPtuNumber: '1234567890',
    terminalCode: '123',
    setPinCode: '987654',
    resetPinCode: '123456',
};
