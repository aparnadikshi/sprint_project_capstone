import { test, expect } from '../../fixture/fixtureapi';

import Ajv from 'ajv';
import apiData from '../../test_data/api.json';

import { AccountsAPI } from '../../pages/Get_acc_api';

import { Schema } from '../../utils/schema_validation';

test.describe('Advanced API Validation', () => {
    let accountsAPI: AccountsAPI;
    test.beforeEach(async ({ apiContext }) => {
        accountsAPI = new AccountsAPI(apiContext);
    });

    test('@api Schema validation for GET account response', async () => {
        const response = await accountsAPI.getAccount(apiData.getAccount.accountId);
        const responseBody = await response.json();
        const ajv = new Ajv();
        const validate = ajv.compile(Schema);
        const valid = validate(responseBody);
        console.log(responseBody);
        expect(valid).toBeTruthy();

    });
    test('@api Data type validation', async () => {
        const response = await accountsAPI.getAccount(apiData.getAccount.accountId);
        const responseBody = await response.json();
        // balance datatype validation
        expect(typeof responseBody.balance).toBe('number');
        // id datatype validation
        expect(typeof responseBody.id).toBe('number');
        // type datatype validation
        expect(typeof responseBody.type).toBe('string');
        console.log('Datatype validation successful');
    });
    test('@api Balance numeric correctness', async () => {
        const response = await accountsAPI.getAccount(apiData.getAccount.accountId);
        const responseBody = await response.json();
        expect(Number.isFinite(responseBody.balance)).toBeTruthy();
        expect(responseBody.balance).toBeGreaterThanOrEqual(0);
        console.log('Balance numeric validation successful');
    });
});