import { test, expect } from "../../playwright-fixture";

test("has title", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Protocol Explorer/);
});

test("can connect wallet", async ({ page }) => {
  await page.goto("/");
  const connectButton = page.getByRole("button", { name: /Connect Wallet/i });
  await expect(connectButton).toBeVisible();
  await connectButton.click();
  await expect(page.getByText(/Protocol Native Wallet/i)).toBeVisible();
});
