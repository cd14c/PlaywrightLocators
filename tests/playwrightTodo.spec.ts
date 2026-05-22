import { test, firefox, BrowserContext, expect } from "@playwright/test";

test.describe("Task testing", () => {
    test("should create a new task", async ({ page }) => {
        await page.goto("https://demo.playwright.dev/todomvc/#/", { waitUntil: 'load', timeout: 60000 });
        await page.getByPlaceholder('What needs to be done?').click();
        await page.getByPlaceholder('What needs to be done?').fill('Task 1');
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        await expect(page.getByText('Task 1')).toBeVisible();
    })

    test("should complete a new task", async ({ page }) => {
        await page.goto("https://demo.playwright.dev/todomvc/#/", { waitUntil: 'load', timeout: 60000 });
        await page.getByPlaceholder('What needs to be done?').click();
        await page.getByPlaceholder('What needs to be done?').fill('Task 1');
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        await expect(page.getByText('Task 1')).toBeVisible();
        await page.getByRole('checkbox').first().click();
        await page.getByRole('link', { name: 'Completed' }).click();
        await expect(page.getByText('Task 1')).toBeVisible();
    })

    test("should delete a new task", async ({ page }) => {
        await page.goto("https://demo.playwright.dev/todomvc/#/", { waitUntil: 'load', timeout: 60000 });
        await page.getByPlaceholder('What needs to be done?').click();
        await page.getByPlaceholder('What needs to be done?').fill('Task 1');
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        await expect(page.getByText('Task 1')).toBeVisible();
        await page.getByText('Task 1').hover();
        await page.getByRole('button', { name: 'Delete' }).first().click();
        await expect (page.getByText('Task 1')).not.toBeVisible();
    })

    test("should show all active tasks", async ({ page }) => {
        await page.goto("https://demo.playwright.dev/todomvc/#/", { waitUntil: 'load', timeout: 60000 });
        await page.getByPlaceholder('What needs to be done?').click();
        await page.getByPlaceholder('What needs to be done?').fill('Task 2');
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        await expect(page.getByText('Task 2')).toBeVisible();

        await page.getByPlaceholder('What needs to be done?').click();
        await page.getByPlaceholder('What needs to be done?').fill('Task 3');
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        await expect(page.getByText('Task 3')).toBeVisible();

        await page.getByRole('link', { name: 'Active' }).click();
        await expect(page.getByText('Task 2')).toBeVisible();
        await expect(page.getByText('Task 3')).toBeVisible();
    })

    test("should show all completed tasks", async ({ page }) => {
        await page.goto("https://demo.playwright.dev/todomvc/#/", { waitUntil: 'load', timeout: 60000 });
        await page.getByPlaceholder('What needs to be done?').click();
        await page.getByPlaceholder('What needs to be done?').fill('Task 2');
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        await expect(page.getByText('Task 2')).toBeVisible();

        await page.getByPlaceholder('What needs to be done?').click();
        await page.getByPlaceholder('What needs to be done?').fill('Task 3');
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        await expect(page.getByText('Task 3')).toBeVisible();
        
        await expect(page.getByText('Task 2')).toBeVisible();
        await page.getByRole('listitem').filter({ hasText: 'Task 2' }).getByLabel('Toggle Todo').click();;

        await expect(page.getByText('Task 3')).toBeVisible();
        await page.getByRole('listitem').filter({ hasText: 'Task 3' }).getByLabel('Toggle Todo').click();

        await page.getByRole('link', { name: 'Completed' }).click();
        await expect(page.getByText('Task 2')).toBeVisible();
        await expect(page.getByText('Task 3')).toBeVisible();
    })
})