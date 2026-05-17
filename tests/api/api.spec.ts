import { APIResponse } from '@playwright/test';
import { test, expect } from '../../fixture/fixtureapi';
import { AccountsAPI } from '../../pages/Get_acc_api';
import { Assert } from '../../utils/api_assert';
import apiData from '../../test_data/api.json';

test.describe('Accounts API Tests', () => {
    let accountsAPI: AccountsAPI;
    let response: APIResponse;
    test.beforeEach(async ({ apiContext }) => {
        accountsAPI = new AccountsAPI(apiContext);
    });
    test('@api Validate GET Account API', async () => {
        response = await accountsAPI.getAccount(
            apiData.getAccount.accountId
        );
        const responseText = await response.json();
        console.log(responseText);
        Assert.verifyStatusCode(
            response,
            apiData.getAccount.expectedStatus
        );
        expect(responseText.id).toBe(
            apiData.getAccount.accountId
        )

    });

    test('@api Validate CREATE Account API', async () => {
        response = await accountsAPI.createAccount(
            apiData.createAccount.customerId,
            apiData.createAccount.newAccountType,
            apiData.createAccount.fromAccountId
        );
        const responseText = await response.json();
        console.log(responseText);
        console.log(response.status())
        Assert.verifyStatusCode(
            response,
            apiData.createAccount.expectedStatus
        );
        expect(responseText.customerId).toBe(
            apiData.createAccount.customerId
        );

        expect(responseText.type).toBe(
            apiData.createAccount.expectedType
        );

        expect(responseText.id).toBeTruthy();
    });
    test("@api verify the account details", async () => {
        response = await accountsAPI.getAccount(
            apiData.getAccount.accountId
        );
        const responseText = await response.json();
        await Assert.verifyStatusCode(
            response,
            apiData.getAccount.expectedStatus
        );
        await Assert.verifyAccountType(
            responseText.type,
            apiData.getAccount.expectedType
        );

        await Assert.verifyBalance(
            responseText.balance,
            apiData.getAccount.expectedBalance
        );
    })
    test('@api Verify API handles invalid account number', async () => {

        response = await accountsAPI.getAccount(apiData.invalidAccountId);
        console.log(await response.text());
        expect(response.status()).toBe(400);
    });
    test('@api Verify API handles invalid customer ID', async () => {
        const response = await accountsAPI.createAccount(99999999, 0, 12345);
        expect(response.status()).not.toBe(200);
        console.log(response.status());
    });

});