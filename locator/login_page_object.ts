import { Page, Locator } from '@playwright/test';
export default class loginpageobject {
    uname: Locator;
    pass: Locator;
    loginbtn: Locator;
    errmsg: Locator;
    logerr: Locator;
    constructor(public page: Page) {
        this.uname = page.locator("input[name='username']");
        this.pass = page.locator("input[name='password']");
        this.loginbtn = page.locator("input[value='Log In']");
        this.errmsg = page.locator("p[class='error']")
        this.logerr = page.locator("h1[class=title]");
    }
}