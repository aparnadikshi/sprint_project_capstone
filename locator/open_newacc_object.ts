import { Page, Locator } from '@playwright/test';
export default class openaccobject {
    openlink: Locator;
    acctype: Locator;
    accid: Locator;
    openbtn: Locator;
    success_msg: Locator;
    new_acc: Locator;

    constructor(public page: Page) {
        this.openlink = page.getByRole('link', { name: 'Open New Account' });
        this.acctype = page.locator("select[id='type']");
        this.accid = page.locator("select[id='fromAccountId']");
        this.openbtn = page.locator("input[value='Open New Account']");
        this.success_msg = page.locator("div[id='openAccountResult']");
        this.new_acc = page.locator("#openAccountResult");
    }
}
