/**
 * De openingstijden moeten zonder scrollen te vinden zijn: bovenaan de
 * homepage klappen ze open onder de status, en op elke pagina zit er een
 * klokje in de menubalk.
 */

import { test, expect } from '@playwright/test'

test('bovenaan de homepage klappen de openingstijden open', async ({ page }) => {
  await page.goto('/')
  const knop = page.getByRole('button', { name: /Alle tijden/ })
  await expect(knop).toHaveAttribute('aria-expanded', 'false')
  await knop.click()
  await expect(page.getByRole('button', { name: /Verberg tijden/ })).toHaveAttribute('aria-expanded', 'true')
  // Het lijstje staat nu bovenin, niet pas in de voettekst.
  const tabel = page.locator('main').getByRole('table').first()
  await expect(tabel).toBeVisible()
  await expect(tabel.getByText(/gesloten/).first()).toBeVisible()
})

test('het klokje in de menubalk toont de openingstijden en gaat dicht met Escape', async ({ page }) => {
  await page.goto('/brillen/')
  const knop = page.getByRole('button', { name: /^Openingstijden/ })
  await knop.click()
  await expect(knop).toHaveAttribute('aria-expanded', 'true')
  const venster = page.locator('header').getByRole('table')
  await expect(venster).toBeVisible()
  await expect(venster).toBeInViewport()

  await page.keyboard.press('Escape')
  await expect(venster).toBeHidden()
  await expect(knop).toBeFocused()
})

test('het klokje gaat dicht bij een klik ernaast', async ({ page }) => {
  await page.goto('/brillen/')
  await page.getByRole('button', { name: /^Openingstijden/ }).click()
  const venster = page.locator('header').getByRole('table')
  await expect(venster).toBeVisible()
  const scherm = page.viewportSize()
  if (!scherm) throw new Error('geen schermmaat')
  await page.mouse.click(10, scherm.height - 200)
  await expect(venster).toBeHidden()
})
