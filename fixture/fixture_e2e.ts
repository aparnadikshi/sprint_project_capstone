import { test as base, request, APIRequestContext } from '@playwright/test';

type UserData = { udata: { url: string; }; };
type APIFixture = {
    apiContext: APIRequestContext;
};
export const myytest = base.extend<
    UserData & APIFixture
>({
    udata: async ({ }, use) => {
        await use({
            url: 'https://parabank.parasoft.com/parabank'
        });
    },
    apiContext: async ({ }, use) => {
        const apiContext =
            await request.newContext({
                baseURL:
                    'https://parabank.parasoft.com/parabank/services/bank/',

                extraHTTPHeaders: {
                    Accept: 'application/json'
                }
            });

        await use(apiContext);

        await apiContext.dispose();
    }
});

