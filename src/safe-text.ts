/** Shared bounded text predicate for Host trust-boundary values. */

export function isBoundedSafeText(value: unknown, maxLength: number, minLength = 1): value is string {
  if (typeof value !== 'string'
    || !Number.isSafeInteger(maxLength)
    || !Number.isSafeInteger(minLength)
    || minLength < 0
    || maxLength < minLength
    || value.length < minLength
    || value.length > maxLength) return false
  return !hasControl(value)
}

export function hasControl(value: string, allowTextWhitespace = false): boolean {
  for (const character of value) {
    const code = character.charCodeAt(0)
    if (allowTextWhitespace && (code === 9 || code === 10 || code === 13)) continue
    if (code < 32 || code === 127) return true
  }
  return false
}
