import { test, expect } from '@playwright/test';
import { myytest } from '../../fixture/fixture_e2e';
import apiData from '../../test_data/api.json';
import loginpage from '../../pages/login_page';
import register from '../../pages/register';
import openaccpage from '../../pages/open_newacc';
import { Assert } from '../../utils/api_assert';
test.describe('UI + API Hybrid Tests', () => {
    myytest('@e2e Verify account created through UI matches API details', async ({ udata, page, apiContext }) => {

        const login = new loginpage(page);
        const openAccountPage = new openaccpage(page);
        const reg = new register(page);
        await reg.navigateto(udata.url)
        await login.login();
        await openAccountPage.openacc_CHECK();
        const accountId = await apiData.getAccount.accountId;
        // API validation
        const response = await apiContext.get(`accounts/${accountId}`);
        const responseBody = await response.json();
        Assert.verifyStatusCode(response, apiData.getAccount.expectedStatus);
        expect(responseBody.id).toBe(Number(accountId));
        expect(responseBody.type).toBe(apiData.createAccount.expectedType);
    });
});