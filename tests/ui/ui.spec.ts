import { Page, test } from '@playwright/test';
import registerpageobject from '../../locator/register_page_object';
import { mytest } from '../../fixture/fixture';
import register from '../../pages/register';
import loginpage from '../../pages/login_page';
import open_newacc from '../../pages/open_newacc';
import assert from '../../utils/assert';

mytest("@ui register data", async ({ udata, page }) => {
    const a = new assert(page);
    const regi = new register(page);
    const log = new loginpage(page);
    const open = new open_newacc(page);
    await regi.navigateto(udata.url);
    if (await log.error) {
        await regi.register();
    }
    await log.login();
    await a.verifyurl(page);
    await a.verifyDropdown(page);
    await open.openacc_CHECK();
    await open.openacc_SAVE();
    await open.succes();
    await a.verify_unique();
})
mytest("@ui invalid login", async ({ udata, page }) => {
    const a = new assert(page);
    const log = new loginpage(page);
    const regi = new register(page);
    await regi.navigateto(udata.url);
    await log.invalid_login();
    await a.verify_invalid();
})