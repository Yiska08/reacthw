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
// Initial six turns: X 0,3,7; O 1,4,8. No winner, X moves next.
async function movementPosition(page: Page) {
  await play(page, 0, 1, 3, 4, 7, 8);
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("selecting a piece does not immediately move it", async ({ page }) => {
  await movementPosition(page);
  await play(page, 7);
  await expectBoard(page, ["X", "O", "", "X", "O", "", "", "X", "O"]);
});

test("fourth move relocates a piece to an adjacent empty square", async ({
  page,
}) => {
  await movementPosition(page);
  await play(page, 3, 6);
  await expectBoard(page, ["X", "O", "", "", "O", "", "X", "X", "O"]);
  await expect(page.getByRole("status")).toContainText("O");
});

test("diagonal adjacency is allowed", async ({ page }) => {
  await play(page, 0, 1, 5, 4, 7, 8);
  await play(page, 7, 3);
  await expectBoard(page, ["X", "O", "", "X", "O", "X", "", "", "O"]);
});

test("nonadjacent moves are rejected and selection is cleared", async ({
  page,
}) => {
  await movementPosition(page);
  await play(page, 0, 6);
  await expectBoard(page, ["X", "O", "", "X", "O", "", "", "X", "O"]);
  await play(page, 3, 6);
  await expectBoard(page, ["X", "O", "", "", "O", "", "X", "X", "O"]);
});

test("moving onto an occupied square is rejected", async ({ page }) => {
  await movementPosition(page);
  await play(page, 3, 4);
  await expectBoard(page, ["X", "O", "", "X", "O", "", "", "X", "O"]);
  await play(page, 3, 6);
  await expect(square(page, 6)).toHaveText("X");
});

test("cannot move an opponent piece", async ({ page }) => {
  await movementPosition(page);
  await play(page, 1, 2);
  await expectBoard(page, ["X", "O", "", "X", "O", "", "", "X", "O"]);
});

test("invalid destination does not consume a turn", async ({ page }) => {
  await movementPosition(page);
  await play(page, 0, 6);
  await expect(page.getByRole("status")).toContainText("X");
});

test("center piece must be vacated if move does not win", async ({ page }) => {
  // X has center; O has three pieces; X must move center or win.
  await play(page, 4, 0, 1, 2, 6, 7);
  await play(page, 6, 3);
  await expectBoard(page, ["O", "X", "O", "", "X", "", "X", "O", ""]);
  await expect(page.getByRole("status")).toContainText("X");
});

test("center piece can move away on a legal turn", async ({ page }) => {
  await play(page, 4, 0, 1, 2, 6, 7);
  await play(page, 4, 3);
  await expectBoard(page, ["O", "X", "O", "X", "", "", "X", "O", ""]);
});

test("three in a row ends the game and prevents further moves", async ({
  page,
}) => {
  await play(page, 0, 3, 1, 4, 2);
  await expectBoard(page, ["X", "X", "X", "O", "O", "", "", "", ""]);
  await expect(page.getByRole("status")).toContainText(/X.*win/i);
  await play(page, 5);
  await expect(square(page, 5)).toBeEmpty();
});

test("diagonal win is recognized", async ({ page }) => {
  await play(page, 0, 1, 4, 2, 8);
  await expect(page.getByRole("status")).toContainText(/X.*win/i);
});

test("O can win", async ({ page }) => {
  await play(page, 0, 3, 1, 4, 8, 5);
  await expect(page.getByRole("status")).toContainText(/O.*win/i);
});

test("winning by movement is recognized", async ({ page }) => {
  await movementPosition(page);
  await play(page, 7, 6);
  await expectBoard(page, ["X", "O", "", "X", "O", "", "X", "", "O"]);
  await expect(page.getByRole("status")).toContainText(/X.*win/i);
});
