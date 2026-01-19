import{test,expect} from '@playwright/test';


test("url",async({page})=>{

await page.goto("http://www.automationpractice.pl/index.php?controller=authentication&back=history");

await expect(page).toHaveURL(/automationpractice/);
})

