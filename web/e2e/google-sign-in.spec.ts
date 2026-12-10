import { expect, test } from '@playwright/test'

const MOCKATOO_LOGIN_URL = /^https:\/\/app\.mockatoo\.globalunderdog\.com\//

test("Google button reaches Mockatoo's login page", async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('button', { name: 'Continue with Google' }).click()
  await expect(page).toHaveURL(MOCKATOO_LOGIN_URL)
  await expect(page.getByLabel('Email', { exact: true })).toBeVisible()
})

test("signs in with Mockatoo's mock Google", async ({ page }) => {
  const email = process.env.MOCKATOO_TEST_EMAIL
  const password = process.env.MOCKATOO_TEST_PASSWORD
  test.skip(!email || !password, 'Set MOCKATOO_TEST_EMAIL and MOCKATOO_TEST_PASSWORD to run the full sign-in')

  await page.goto('/login')
  await page.getByRole('button', { name: 'Continue with Google' }).click()
  await expect(page).toHaveURL(MOCKATOO_LOGIN_URL)
  await page.getByLabel('Email', { exact: true }).fill(email!)
  await page.getByLabel('Password', { exact: true }).fill(password!)
  await page.getByRole('button', { name: 'Log in with password' }).click()
  await page.getByRole('button', { name: 'Authorize', exact: true }).click()
  await expect(page).toHaveURL(/\/wikis/)
  await expect.poll(async () =>
    (await page.context().cookies()).some((c) => /^sb-.*-auth-token/.test(c.name)),
  ).toBe(true)
})
