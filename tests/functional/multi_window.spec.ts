import { test, expect } from '@playwright/test';

test.describe('Multiple Windows Test Suite', () => {
    test('should handle multiple windows correctly', async ({ page }) => {
        // Navigate to the main page
        await page.goto('https://the-internet.herokuapp.com/');
        
        // Click on "Multiple Windows" link and wait for the new page
        const [newWindow] = await Promise.all([
            page.waitForEvent('popup'),
            page.getByRole('link', { name: 'Multiple Windows' }).click()
        ]);

        // Assert the title of the new window
        await expect(newWindow).toHaveTitle('New Window');

        // Click on "Click Here" link in the new window and wait for another window
        const [thirdWindow] = await Promise.all([
            newWindow.waitForEvent('popup'),
            newWindow.getByRole('link', { name: 'Click Here' }).click()
        ]);

        // Assert the header text in the third window
        const headerText = await thirdWindow.locator('h3').textContent();
        await expect(headerText).toBe('New Window');

        // Verify we can still interact with the parent window
        await page.bringToFront();
        const parentHeader = await page.locator('h3').textContent();
        await expect(parentHeader).toBe('Opening a new window');

        // Close the child windows
        await thirdWindow.close();
        await newWindow.close();
    });
});
