import { expect, APIResponse } from '@playwright/test';
export class Assert {
    static verifyStatusCode(
        response: APIResponse,
        expectedStatus: number
    ) {
        expect(response.status()).toBe(expectedStatus);
    }
    static verifyaccno(actualId: number,
        expectedId: number) {
        expect(actualId).toBe(expectedId);
    }
    static verifyBalance(
        actualBalance: number,
        expectedBalance: number
    ) {
        expect(actualBalance).toBe(expectedBalance);
    }
    static verifyAccountType(
        actualType: string,
        expectedType: string
    ) {
        expect(actualType).toBe(expectedType);
    }


}