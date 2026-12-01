import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'

const silentAudio = readFileSync('tests/e2e/fixtures/silent.m4a')

test('opens all medical dictionaries, types a phrase, and uses speech when its online audio fails', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('dismissStartCardDate', '"2020-01-01T00:00:00.000Z"')
    Object.defineProperty(window.speechSynthesis, 'speak', {
      value: (utterance: SpeechSynthesisUtterance) => {
        document.documentElement.dataset.spoken = utterance.text
        document.documentElement.dataset.accent = utterance.lang
        utterance.dispatchEvent(new Event('end'))
      },
    })
  })
  await page.route('**/dict.youdao.com/**', (route) => {
    const term = new URL(route.request().url()).searchParams.get('audio')
    return term === 'connective tissue'
      ? route.fulfill({ status: 500, body: 'Unavailable' })
      : route.fulfill({ status: 200, contentType: 'audio/mp4', body: silentAudio })
  })
  await page.goto('./')
  await expect(page).toHaveTitle(/医学英语练习/)
  const subjects = page.getByRole('navigation', { name: '医学词库' })
  const headword = page.locator('.tooltip-info').locator('span.font-mono')
  const currentTerm = async () => (await headword.allTextContents()).join('')
  await expect.poll(currentTerm).toBe('histology')

  for (const [subject, first] of [
    ['胚胎学', 'embryology'],
    ['解剖学', 'anatomy'],
    ['生物化学', 'biochemistry'],
    ['医学免疫学', 'immunology'],
    ['组织学', 'histology'],
  ]) {
    await subjects.getByRole('button', { name: subject, exact: true }).click()
    await expect.poll(currentTerm).toBe(first)
  }

  await page.keyboard.press('Enter')
  for (const term of ['histology', 'epithelium']) {
    await expect.poll(currentTerm).toBe(term)
    await page.keyboard.type(term)
  }
  await expect.poll(currentTerm).toBe('connective␣tissue')
  await expect(page.locator('html')).toHaveAttribute('data-spoken', 'connective tissue')
  await expect(page.locator('html')).toHaveAttribute('data-accent', 'en-US')
  await page.keyboard.press('Control+v')
  await expect.poll(currentTerm).toMatch(/^_+$/)
  await page.keyboard.type('connective tissue')
  await expect.poll(currentTerm).toMatch(/^_+$/)
  await page.keyboard.press('Control+v')
  await expect.poll(currentTerm).toBe('muscle␣tissue')
})
