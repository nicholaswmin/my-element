import { test } from 'node:test'
import { page } from './helpers/browser.js'

test('#my-element', async t => {
  t.beforeEach(async t => {
    Object.assign(t, await page('test.page.html'))

    return t.page.waitForSelector('paper-button')
  })

  t.afterEach(t => t.browser?.close())

  await t.test('initialization', async t => {
    await t.test('registers', async t => {
      t.assert.ok(await t.page.$('my-element'))
    })

    await t.test('starts with initial state', async t => {
      await t.page.waitForSelector('my-element p')

      t.assert.strictEqual(
        await t.page.$eval('my-element p', el => el.textContent),
        'Counter: 0'
      )
    })

    await t.test('emits 0 browser errors', async t => {
      t.assert.deepStrictEqual(t.console, [])
    })
  })

  await t.test('pressing a button', async t => {
    t.beforeEach(async t => {
      await t.page.click('paper-button')

      return t.page.waitForSelector('my-element p')
    })

    await t.test('updates counter', async t => {
      t.assert.strictEqual(
        await t.page.$eval('my-element p', el => el.textContent),
        'Counter: 1'
      )
    })

    await t.test('emits 0 browser errors', async t => {
      t.assert.deepStrictEqual(t.console, [])
    })
  })
})
