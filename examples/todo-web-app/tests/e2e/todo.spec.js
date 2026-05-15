const path = require("path");
const { test, expect } = require("@playwright/test");

const appUrl = `file://${path.resolve(__dirname, "../../src/index.html")}`;

test.beforeEach(async ({ page }) => {
  await page.goto(appUrl);
  await page.evaluate(() => window.localStorage.clear());
  await page.reload();
});

test("adds, completes, filters, deletes, and persists todos", async ({ page }) => {
  await page.getByLabel("New todo").fill("Write feature spec");
  await page.getByRole("button", { name: "Add" }).click();

  await expect(page.getByText("Write feature spec")).toBeVisible();

  await page.getByLabel("Mark Write feature spec complete").check();
  await expect(page.locator(".todo-item.completed")).toContainText("Write feature spec");

  await page.getByRole("button", { name: "Active" }).click();
  await expect(page.getByText("No todos yet.")).toBeVisible();

  await page.getByRole("button", { name: "Completed" }).click();
  await expect(page.getByText("Write feature spec")).toBeVisible();

  await page.reload();
  await expect(page.getByText("Write feature spec")).toBeVisible();

  await page.getByRole("button", { name: "Delete Write feature spec" }).click();
  await expect(page.getByText("Write feature spec")).toHaveCount(0);
});

