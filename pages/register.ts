import { Page } from "@playwright/test";
import registerpageobject from "../locator/register_page_object";
import registerdata from "../test_data/registerdata.json";
export default class register {
    reg: registerpageobject;
    constructor(public page: Page) {
        this.reg = new registerpageobject(page);
    }
    async navigateto(url: string) {
        await this.page.goto(url)
    }
    async register() {
        await this.reg.reglink.click();
        await this.reg.Fname.fill(registerdata.valid.FirstName);
        await this.reg.Lname.fill(registerdata.valid.LastName);
        await this.reg.add.fill(registerdata.valid.Address);
        await this.reg.zip.fill(registerdata.valid.ZipCode);
        await this.reg.City.fill(registerdata.valid.City);
        await this.reg.state.fill(registerdata.valid.State);
        await this.reg.phone.fill(registerdata.valid.Phone);
        await this.reg.ssn.fill(registerdata.valid.SSN);
        await this.reg.username.fill(registerdata.valid.Username);
        await this.reg.password.fill(registerdata.valid.Password);
        await this.reg.confirm.fill(registerdata.valid.Confirm)
    }
}