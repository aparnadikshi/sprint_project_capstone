import { Page } from '@playwright/test';
import openaccobject from '../locator/open_newacc_object';

export default class openaccpage {
    open: openaccobject;
    constructor(public page: Page) {
        this.open = new openaccobject(page);
    }
    async openacc_CHECK() {
        await this.open.openlink.click();
        await this.open.acctype.selectOption("CHECKING");
        await this.open.openbtn.click();

    }
    async openacc_SAVE() {
        await this.open.openlink.click();
        await this.open.acctype.selectOption("SAVINGS");
        await this.open.openbtn.click();
    }
    async succes() {
        const msg = await this.open.success_msg.textContent();
        console.log(msg);
        const new_acc = await this.open.success_msg.textContent();
        console.log(new_acc);//not displayed

    }
}