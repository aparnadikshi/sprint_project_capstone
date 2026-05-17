import { Page, Locator } from '@playwright/test';
export default class registerpageobject {
    Fname: Locator;
    Lname: Locator;
    add: Locator;
    City: Locator;
    state: Locator;
    zip: Locator;
    phone: Locator;
    ssn: Locator;
    username: Locator;
    password: Locator;
    confirm: Locator;
    registerBtn: Locator;
    reglink: Locator;
    constructor(public page: Page) {
        this.reglink = page.getByRole("link", { name: 'Register' })
        this.Fname = page.locator("input[id='customer.firstName']");
        this.Lname = page.locator("input[id='customer.lastName']");
        this.add = page.locator("input[id='customer.address.street']");
        this.City = page.locator("input[id='customer.address.city']");
        this.state = page.locator("input[id='customer.address.state']");
        this.zip = page.locator("input[id='customer.address.zipCode']");
        this.phone = page.locator("input[id='customer.phoneNumber']");
        this.ssn = page.locator("input[id='customer.ssn']");
        this.username = page.locator("input[id='customer.username']");
        this.password = page.locator("input[id='customer.password']");
        this.confirm = page.locator("input[id='repeatedPassword']");
        this.registerBtn = page.locator("input[value='Register']")

    }
}