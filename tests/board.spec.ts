import { test, expect, type Page } from "@playwright/test";

const square = (page: Page, index: number) =>
  page.getByTestId(`square-${String(index)}`);
async function play(page: Page, ...indices: number[]) {
  for (const index of indices) await square(page, index).click();
}
async function expectBoard(page: Page, cells: string[]) {
  for (let i = 0; i < 9; i++)
    await expect(square(page, i)).toHaveText(cells[i] ?? "");
}
const blank = ["", "", "", "", "", "", "", "", ""];

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("renders nine ordered, clickable squares", async ({ page }) => {
  await expect(page.locator("button.square")).toHaveCount(9);
  for (let i = 0; i < 9; i++)
    await expect(square(page, i)).toHaveAttribute(
      "aria-label",
      `Square ${String(i + 1)}`,
    );
});

test("new board is empty and X starts", async ({ page }) => {
  await expectBoard(page, blank);
  await expect(page.getByRole("status")).toContainText("X");
});

test("clicking an empty square places X", async ({ page }) => {
  await play(page, 0);
  await expectBoard(page, ["X", "", "", "", "", "", "", "", ""]);
});

test("players alternate and occupied squares cannot be overwritten", async ({
  page,
}) => {
  await play(page, 0, 0);
  await expectBoard(page, ["X", "", "", "", "", "", "", "", ""]);
  await play(page, 4);
  await expectBoard(page, ["X", "", "", "", "O", "", "", "", ""]);
  await expect(page.getByRole("status")).toContainText("X");
});

test("players place at most three pieces each", async ({ page }) => {
  await play(page, 0, 1, 3, 4, 7, 8);
  await expectBoard(page, ["X", "O", "", "X", "O", "", "", "X", "O"]);
});

test("new game resets pieces and turn", async ({ page }) => {
  await play(page, 0, 4);
  await page.getByRole("button", { name: "New game" }).click();
  await expectBoard(page, blank);
  await expect(page.getByRole("status")).toContainText("X");
});

test("refresh starts a new game", async ({ page }) => {
  await play(page, 0, 4);
  await page.reload();
  await expectBoard(page, blank);
});
