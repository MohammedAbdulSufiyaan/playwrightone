import {test, expect, Locator} from '@playwright/test';


test("verify form",async({page})=>{

await page.goto("https://demoqa.com/automation-practice-form");
await page.getByRole("textbox",{name:"First Name"}).fill("sam rogers");
await page.getByRole("textbox",{name:"Last Name"}).fill("robert");
await page.getByRole("textbox",{name:"name@example.com"}).fill("samrobert@gmail.com");
await page.locator("//label[contains(.,'Male')]").click();
await page.getByRole("textbox",{name:"Mobile Number"}).fill("98710");
await page.locator("//label[text()='Sports']").click();
await page.locator("//label[text()='Reading']").click();
const Value : Locator = page.locator("//h1[text()='Practice Form']");
await expect (Value).toBeVisible();
// const isVisible: Locator =page.getByLabel("Practice Form").isVisible();
// await page.pause();

});