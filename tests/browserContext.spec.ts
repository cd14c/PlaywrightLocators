import { test, firefox, BrowserContext, chromium } from "@playwright/test";

test.describe("Browser Context", () => {
    test("should create a new browser context", async ({ }) => {
        const browser = await firefox.launch();
        const context: BrowserContext = await browser.newContext();
        console.log('browser context: ', browser.contexts().length);
        const page = await context.newPage();
        await page.goto("https://www.playwright.dev/");
        //console.log('context: ', context.pages().length);
        console.log('browser context: ', browser.contexts().length);
        await browser.close();
    })

    test("should open multiple pages in a new context", async ({ }) => {
        const browser = await chromium.launch();
        const context: BrowserContext = await browser.newContext();
        console.log('browser context: ', browser.contexts().length);
        const page1 = await context.newPage();
        await page1.goto("https://www.playwright.dev/docs/intro");
        const page2 = await context.newPage();
        await page2.goto("https://www.playwright.dev/docs/writing-tests");
        console.log('browser context: ', browser.contexts().length);
        await page1.screenshot({ path: "./test/screenshots/screenshot1.png" });
        await page2.screenshot({ path: "./test/screenshots/screenshot2.png" });
        await browser.close();
    })
})

test.describe("Homeork", () => {
    test("should do something", async ({ }) => {
        //tarea
    })
})