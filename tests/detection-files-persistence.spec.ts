import { expect, test } from "@playwright/test";

test("detection files list persists after sidebar navigation", async ({ page }) => {
  const unique = Date.now().toString().slice(-6);
  const fileName = `debug-upload-${unique}.txt`;

  await page.goto("/detection/files");
  await page.locator('input[type="file"]').setInputFiles({
    name: fileName,
    mimeType: "text/plain",
    buffer: Buffer.from("debug payload"),
  });
  await page.getByRole("button", { name: "업로드" }).click();

  await expect(page.getByText(fileName)).toBeVisible();

  await page.getByRole("link", { name: "종합 대시보드" }).first().click();
  await expect(page).toHaveURL(/\/dashboard/);
  await page.goBack();
  await expect(page).toHaveURL(/\/detection\/files/);

  await expect(page.getByText(fileName)).toBeVisible();
});
