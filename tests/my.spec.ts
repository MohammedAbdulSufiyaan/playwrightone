import {test,expect} from '@playwright/test';


test("title",async({page})=>{

    await page.goto("http://www.automationpractice.pl/index.php?controller=authentication&back=history");
  let title: String=  await page.title();

  console.log("title",title);
   await expect(page).toHaveTitle("Login - My Shop");
})