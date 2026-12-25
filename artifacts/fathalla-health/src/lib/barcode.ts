/** Every form the catalog may store a typed or scanned barcode as, best match first. */
export function barcodeCandidates(input: string): string[] {
  const text = input.trim()
  // Arabic keyboards type Arabic-Indic digits, and printed codes are often spaced.
  const digits = text
    .replace(/[\u0660-\u0669]/g, d => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06f0-\u06f9]/g, d => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\s-]/g, '')
  if (!/^\d+$/.test(digits)) return text ? [text] : []
  // A 12-digit UPC-A and the same code with a leading 0 (EAN-13) are one product:
  // cameras usually report the 13-digit form.
  if (digits.length === 12) return [digits, `0${digits}`]
  if (digits.length === 13 && digits.startsWith('0')) return [digits, digits.slice(1)]
  return [digits]
}
