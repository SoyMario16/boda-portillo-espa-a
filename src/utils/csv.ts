export function csvText(value: string) {
  const clean = value.replace(/[\p{Cc}\p{Cf}]/gu, ' ').trim()
  const protectedText = /^[=+\-@＝＋－＠]/u.test(clean) ? "'" + clean : clean
  return '"' + protectedText.replaceAll('"','""') + '"'
}
