import { expect, test } from "@playwright/test";

test.describe("Settings menu reflection", () => {
  test("category visibility checkbox updates sidebar immediately", async ({ page }) => {
    await page.goto("/settings/menu");

    const sidebarCategory = page.getByTestId("sidebar-category-monitoring");
    await expect(sidebarCategory).toBeVisible();

    const visibleToggle = page.getByTestId("toggle-category-visible-monitoring");

    await visibleToggle.uncheck();
    await expect(sidebarCategory).toHaveCount(0);

    await visibleToggle.check();
    await expect(sidebarCategory).toBeVisible();
  });

  test("custom menu path/description edit is reflected", async ({ page }) => {
    const unique = Date.now().toString().slice(-6);
    const menuLabel = `test-menu-${unique}`;
    const firstPath = `/custom/test-${unique}`;
    const secondPath = `/custom/test-${unique}-edited`;
    const firstDescription = `설명-${unique}`;
    const secondDescription = `설명수정-${unique}`;

    await page.goto("/settings/menu");

    await page.getByTestId("new-module-label").fill(menuLabel);
    await page.getByTestId("new-module-path").fill(firstPath);
    await page.getByTestId("new-module-description").fill(firstDescription);
    await expect(page.getByTestId("new-module-label")).toHaveValue(menuLabel);
    await expect(page.getByTestId("add-module-button")).toBeEnabled();
    await page.getByTestId("add-module-button").click();

    const moduleCard = page.locator('[data-testid^="settings-module-custom."]').filter({ hasText: menuLabel }).first();
    await expect(moduleCard).toBeVisible();

    const pathInput = moduleCard.getByPlaceholder("경로");
    const descInput = moduleCard.getByPlaceholder("설명");
    await pathInput.fill(secondPath);
    await descInput.fill(secondDescription);

    await page.goto(secondPath);
    await expect(page.getByRole("heading", { name: menuLabel }).first()).toBeVisible();
    await expect(page.getByText(secondDescription)).toBeVisible();
  });
});
