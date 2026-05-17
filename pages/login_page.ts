import { expect, Page } from '@playwright/test';
import loginpageobject from '../locator/login_page_object';
import registerdata from "../test_data/registerdata.json";
export default class loginpage {
    log: loginpageobject;
    constructor(public page: Page) {
        this.log = new loginpageobject(page);
    }
    async login() {
        await this.log.uname.fill(registerdata.valid.Username);
        await this.log.pass.fill(registerdata.valid.Password);
        await this.log.loginbtn.click();
    }
    async error() {
        await expect(this.log.errmsg).toContainText("An internal error has occurred and has been logged.")
    }
    async invalid_login() {
        await this.log.uname.fill(registerdata.invalidlogin.User);
        await this.log.pass.fill(registerdata.invalidlogin.Pass);
    }
}