import {test,expect, Locator}    from '@playwright/test';

test("verify playwrightbuilt - in locators",async({page})=>{

await page.goto("https://demo.nopcommerce.com/");

const logo : Locator =page.getByAltText("nopCommerce demo store")
 await expect(logo).toBeVisible();
const text :Locator =page.getByText("Welcome to our store");

await expect(text).toBeVisible();

await expect(page.getByText(/welcome\s*to\s*our\s*store/i)).toBeVisible();

await page.getByRole("link",{name:"Register"}).click();

await expect(page.getByRole("heading",{name:'Register'})).toBeVisible();
// await page.goto("https://demo.nopcommerce.com/register");
await page.getByLabel('First name:').fill("John");
await page.locator("//input[@name='LastName']").fill("Doe");
})