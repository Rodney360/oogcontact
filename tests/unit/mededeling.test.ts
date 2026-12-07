import { test } from 'node:test'
import assert from 'node:assert/strict'

import { mededelingZichtbaar, vandaagInNederland, type Mededeling } from '../../src/lib/mededeling.ts'

const vakantie: Mededeling = {
  tekst: 'Wij zijn gesloten.',
  link: null,
  vanaf: '2026-12-06',
  totEnMet: '2026-12-21',
}

test('de mededeling staat er van de begin- tot en met de einddatum', () => {
  assert.equal(mededelingZichtbaar(vakantie, '2026-12-05'), false)
  assert.equal(mededelingZichtbaar(vakantie, '2026-12-06'), true)
  assert.equal(mededelingZichtbaar(vakantie, '2026-12-21'), true)
  assert.equal(mededelingZichtbaar(vakantie, '2026-12-22'), false)
})

test('zonder datums staat de mededeling er gewoon', () => {
  assert.equal(mededelingZichtbaar({ ...vakantie, vanaf: null, totEnMet: null }, '2030-01-01'), true)
})

test('"vandaag" is de Nederlandse datum, ook vlak na middernacht', () => {
  // 21 december 23.30 uur UTC is in Nederland al 22 december.
  assert.equal(vandaagInNederland(new Date('2026-12-21T23:30:00Z')), '2026-12-22')
})
