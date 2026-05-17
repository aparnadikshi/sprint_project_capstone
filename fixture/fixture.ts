import { test as sampleTest } from "@playwright/test";

export const mytest = sampleTest.extend<{   //extend to add additional features
    udata: { url: string }
}>({
    udata: async ({ }, use) => {
        await use({
            url: "https://parabank.parasoft.com/parabank/overview.htm"
        });
    },
});