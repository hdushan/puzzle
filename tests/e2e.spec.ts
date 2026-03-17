import { test, expect } from '@playwright/test';

test.describe('Alphametic Solver E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should have the correct title', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Cryptarithm Solver');
  });

  test('should solve the default equation (USSR + USA = PEACE)', async ({ page }) => {
    // Check initial values
    await expect(page.locator('input[placeholder="USSR"]')).toHaveValue('USSR');
    await expect(page.locator('input[placeholder="USA"]')).toHaveValue('USA');
    await expect(page.locator('input[placeholder="PEACE"]')).toHaveValue('PEACE');

    // Click solve
    await page.click('button:has-text("Solve Equation")');

    // Wait for solution
    await expect(page.locator('text=Digit Mapping')).toBeVisible({ timeout: 15000 });

    // Check mapping grid
    const mappingGrid = page.locator('text=Digit Mapping').locator('..');
    await expect(mappingGrid).toBeVisible();
  });

  test('should clear fields when reset is clicked', async ({ page }) => {
    await page.click('button:has-text("Clear Fields")');
    
    const inputs = page.locator('input[type="text"]');
    for (let i = 0; i < await inputs.count(); i++) {
      await expect(inputs.nth(i)).toHaveValue('');
    }
  });

  test('should show error for impossible equations', async ({ page }) => {
    await page.click('button:has-text("Clear Fields")');
    
    // Enter impossible equation: A + A = A (where A != 0, but leading digit can't be 0)
    // Actually A + A = A means A = 0, but if A is leading it can't be 0.
    const inputs = page.locator('input[type="text"]');
    await inputs.nth(0).fill('AA');
    await inputs.nth(1).fill('AA');
    await inputs.nth(2).fill('AA');

    await page.click('button:has-text("Solve Equation")');
    
    await expect(page.locator('text=No solution found')).toBeVisible();
  });
});
