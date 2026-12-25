import assert from 'node:assert/strict'
import { test } from 'node:test'
import { barcodeCandidates } from '../src/lib/barcode'

test('typed and scanned barcodes match the forms the catalog may store', () => {
  assert.deepEqual(barcodeCandidates(' 2000000000121 '), ['2000000000121'])
  assert.deepEqual(barcodeCandidates('٢٠٠٠٠٠٠٠٠٠١٢١'), ['2000000000121'])
  assert.deepEqual(barcodeCandidates('2 000000-000121'), ['2000000000121'])
  assert.deepEqual(barcodeCandidates('0036000291452'), ['0036000291452', '036000291452'])
  assert.deepEqual(barcodeCandidates('036000291452'), ['036000291452', '0036000291452'])
  assert.deepEqual(barcodeCandidates('https://example.test/p-1'), ['https://example.test/p-1'])
  assert.deepEqual(barcodeCandidates('   '), [])
})
