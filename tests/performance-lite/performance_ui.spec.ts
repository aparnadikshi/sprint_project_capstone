import { test, expect } from '@playwright/test';
import { mytest } from '../../fixture/fixture';

test.describe('UI Performance Tests', () => {
    mytest('@performance Capture UI page load time', async ({ udata, page }) => {
        await page.goto(udata.url);
        const loadTime = await page.evaluate(() => {
            const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
            return navigation.loadEventEnd;
        });
        console.log(`UI Load Time: ${loadTime} ms`);
        // expect(loadTime).toBeLessThan(3000);
    });

});