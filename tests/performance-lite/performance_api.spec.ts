import { test, expect } from '../../fixture/fixtureapi';
import apiData from '../../test_data/api.json';
import { AccountsAPI } from '../../pages/Get_acc_api';

test.describe('API Performance Tests', () => {
    test('@performance Capture API response time', async ({ apiContext }) => {
        const accountsAPI = new AccountsAPI(apiContext);
        const start = Date.now();
        const response = await accountsAPI.getAccount(apiData.getAccount.accountId);
        const end = Date.now();
        const responseTime = end - start;
        console.log(`API Response Time: ${responseTime} ms`);
        expect(response.status()).toBe(200);
        console.log(responseTime);
        // expect(responseTime).toBeLessThan(2000);

    });
    test('@performance Basic throughput validation', async ({ apiContext }) => {
        const start = Date.now();
        const requests = [];
        for (let i = 0; i < 10; i++) {
            requests.push(apiContext.get(`accounts/${apiData.getAccount.accountId}`));
        }
        const responses = await Promise.all(requests);
        const end = Date.now();
        console.log(`10 parallel requests completed in ${end - start} ms`);
        for (const response of responses) {
            expect(response.status()).toBe(200);
        }
    });
    test('@performance Repeated GET Accounts API', async ({ apiContext }) => {
        const requests = [];
        const start = Date.now();
        for (let i = 0; i < 20; i++) {
            requests.push(apiContext.get(`accounts/${apiData.getAccount.accountId}`)
            );
        }
        const responses = await Promise.all(requests);
        const end = Date.now();
        console.log(`20 API requests executed successfully ${end - start}`);
        for (const response of responses) {
            expect(response.status()).toBe(200);
        }
    });

});