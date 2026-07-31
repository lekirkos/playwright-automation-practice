import { test, expect } from '@playwright/test';



test('login with valid credentials', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/login');

    await page.locator('#username').fill('tomsmith');

    await page.locator('#password').fill('SuperSecretPassword!')

    await page.getByRole('button', { name:' Login'}).click();

    await expect(page.getByText('You logged into a secure area!')).toBeVisible();

});

test('try to login with invalid name and password', async({page}) => {

    await page.goto('https://the-internet.herokuapp.com/login');

    await page.locator('#username').fill('wrong');

    await page.locator('#password').fill('WRONG')

    await page.getByRole('button', { name:' Login'}).click();

    await expect(page.locator('#flash')).toContainText('Your username is invalid!');

    await expect(page).toHaveURL(/.*login/);

    })

test ('test_new_tab', async({page, context}) =>  {

    await page.goto('https://the-internet.herokuapp.com/windows');

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('link', { name:'Click Here'}).click()
    ]);


    await expect(newPage.getByText('New Window')).toBeVisible()
    await expect(newPage).toHaveURL('https://the-internet.herokuapp.com/windows/new');

    await newPage.close()

    await expect(page).toHaveURL('https://the-internet.herokuapp.com/windows');

    })