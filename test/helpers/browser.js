// Browser testing helpers for Puppeteer

import puppeteer from 'puppeteer'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))

export const page = async (htmlFile) => {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: [
      '--disable-web-security',
      '--disable-features=IsolateOrigins',
      '--no-sandbox'
    ]
  })

  const page = await browser.newPage()
  const errors = []
  const testPath = join(__dirname, htmlFile)

  page.on('pageerror', error => errors.push(String(error)))
  page.on('console', msg => {
    if (msg.type() === 'error')
      errors.push(msg.text())
  })

  await page.goto(`file://${testPath}`)

  return {
    browser,
    page,
    get console() {
      return [...errors]
    }
  }
}
