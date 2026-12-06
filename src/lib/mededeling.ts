/**
 * Of de mededeling bovenaan de site nu te zien hoort te zijn.
 *
 * Staat los van beheer.ts, omdat dit ook in de browser draait: de site wordt
 * vooraf gebouwd, en zonder een controle in de browser zou een vakantiemelding
 * pas verdwijnen bij de eerstvolgende keer dat de site opnieuw gebouwd wordt.
 */

export type Mededeling = {
  tekst: string
  link: string | null
  /** "2026-12-06"; null = meteen. */
  vanaf: string | null
  /** "2026-12-21"; null = zolang hij aanstaat. */
  totEnMet: string | null
}

/** "2026-12-06" van vandaag, in Nederlandse tijd. */
export function vandaagInNederland(nu: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam' }).format(nu)
}

/** Of de mededeling op deze dag ("2026-12-06") getoond wordt. */
export function mededelingZichtbaar(m: Mededeling, dag: string): boolean {
  // Datums vergelijken als tekst kan gewoon: "2026-09-16" > "2026-07-01".
  if (m.vanaf && dag < m.vanaf) return false
  if (m.totEnMet && dag > m.totEnMet) return false
  return true
}
