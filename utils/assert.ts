import { expect, Page } from '@playwright/test';
import loginpageobject from '../locator/login_page_object';
import openaccobject from '../locator/open_newacc_object';
export default class assert {
    log: loginpageobject;
    open: openaccobject;
    constructor(public page: Page) {
        this.open = new openaccobject(page);
        this.log = new loginpageobject(page);
    }
    async verifyurl(page: Page) {
        await expect(page).toHaveURL(/overview/);

        //     await expect(
        //         page.locator(homepageObject.dashboardHeader)
        //     ).toBeVisible();
        // }
    }
    async verifyDropdown(page: Page) {
        await this.open.acctype.isVisible();
        console.log("Dropdown visible")
    }
    async verifyC_S(page: Page) {
        const options = await this.open.acctype.locator('option').allTextContents();
        expect(options).toContain('CHECKING');
        expect(options).toContain('SAVINGS');
        console.log("Checking and saving Options Visible");
    }
    async verifyCheckingSelected(page: Page) {
        await expect(this.open.acctype).toHaveValue("0");
        console.log("Checking option already selected");
    }
    async verify_unique() {
        await this.page.getByRole("link", { name: "Accounts Overview" }).click();
        await this.page.locator("#accountTable tbody tr td a").first().waitFor();
        const acc = await this.page.locator("#accountTable tbody tr td a").allTextContents();
        console.log(acc);
        const uniqueAccounts = [...new Set(acc)];
        expect(uniqueAccounts.length).toBe(acc.length);
        console.log("all account number are unique");
    }
    async verify_invalid() {
        await expect(this.log.logerr).toContainText("Error!");
        console.log("this user is not registered");
    }

}