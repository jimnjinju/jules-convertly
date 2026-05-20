import { test, expect } from '@playwright/test';

test('converter website basic functionality', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // Check title
  await expect(page.locator('h1')).toHaveText('Convertly');

  // Length conversion check (default)
  const input = page.locator('input[type="number"]');
  await input.fill('100');

  // 100 meters to kilometers should be 0.1
  const result = page.locator('div.bg-blue-50 p.text-4xl');
  await expect(result).toContainText('0.1');
  await expect(result).toContainText('kilometers');

  // Change category to temperature
  await page.locator('select').first().selectOption('temperature');

  // Change units: Celsius to Fahrenheit
  await page.locator('select').nth(1).selectOption('celsius');
  await page.locator('select').nth(2).selectOption('fahrenheit');

  await input.fill('0');
  await expect(result).toContainText('32');
  await expect(result).toContainText('fahrenheit');

  await input.fill('100');
  await expect(result).toContainText('212');

  // Slider interaction check
  const slider = page.locator('input[type="range"]');
  await slider.fill('500');
  await expect(input).toHaveValue('500');
  // 500 Celsius to Fahrenheit: 500 * 9/5 + 32 = 900 + 32 = 932
  await expect(result).toContainText('932');

  await page.screenshot({ path: 'screenshot.png', fullPage: true });
});
