import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('today page has no detectable accessibility violations', async ({
  page,
}) => {
  await page.goto('/today')

  await expect(page.getByRole('heading', { name: 'امروز' })).toBeVisible()

  const results = await new AxeBuilder({ page }).analyze()

  expect(results.violations).toEqual([])
})
