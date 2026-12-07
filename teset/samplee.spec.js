import {test, expect} from '@playwright/test'

test('Timeout Assertions Demo', async ({page})=>{
    
    // Set test timeout
    test.setTimeout(10000);
    
    // Open page
    await page.goto('http://127.0.0.1:5500/sample.html');
    
    // Verify heading
    await expect(page.locator('#heading')).toHaveText('Welcome to Timeout Testing');
    
    // Verify input value
    await expect(page.locator('#username')).toHaveValue('playwright_user');

    // Verify checkbox
    await expect(page.locator('#agree')).toBeChecked();

    // Verify hidden paragraph
    await expect(page.locator('#hiddenPara')).toBeHidden();

    // Wait for delayed button
    await expect(page.locator('#delayedButton')).toBeVisible({timeout: 7000});

    // Click button
    await page.locator('#delayedButton').click({timeout:7000});

    // Verify status message
    await expect(page.locator('#status')).toBeVisible({timeout: 8000});

    // Verify text
    await expect (page.locator('#status')).toHaveText('Done', {timeout: 8000});
});

//ravi shekher is 