import { expect, test } from '@playwright/test'

test('redirects to the today page', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveURL('/today')

  await expect(page.getByRole('heading', { name: 'امروز' })).toBeVisible()
})
