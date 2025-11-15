const {test, expect} = require('@playwright/test');

test('A user logs in with valid credentials, adds one product to the cart, verifies the product name in the cart, and logs out', async ({page}) => {
  // Navigate to the login page
  await page.goto('https://www.saucedemo.com/');
    // Enter valid username
    await page.fill('#user-name', 'standard_user');
    // Enter valid password
    await page.fill('#password', 'secret_sauce');
    // Click the login button
    await page.click('#login-button');
    // Verify that the user is redirected to the inventory page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    // Add the first product to the cart
    const addBtn = await page.locator('button[id^="add-to-cart"], button.btn_inventory').first();
    await addBtn.click();

    // Capture the name of that first product on the products page
    const firstProduct = await page.locator('.inventory_item_name').first();
    const firstProductName = (await firstProduct.innerText()).trim();

    // Navigate to the cart page
    await page.click('.shopping_cart_link');

    // Verify that the product name in the cart matches the name captured earlier
    const cartProduct = await page.locator('.inventory_item_name').first();
    const cartProductName = (await cartProduct.innerText()).trim();
    expect(cartProductName).toBe(firstProductName);

    // Log out from the application
    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');

    // Verify that the user is redirected to the login page
    await expect(page).toHaveURL('https://www.saucedemo.com/');
});