'use client'

/**
 * Het lijstje met openingstijden.
 *
 * Normaal is dat gewoon de vaste week: maandag tot en met zondag. Wijkt er in
 * de komende zeven dagen iets af (een feestdag, een vakantie, een dag extra
 * open), dan toont het lijstje die zeven dagen met hun datum en de tijden die
 * dan echt gelden. Anders zou er "dinsdag gesloten" staan op de dinsdag dat
 * de winkel juist extra open is.
 *
 * Dat wordt in de browser uitgerekend: de pagina is vooraf gebouwd, en welke
 * week "de komende" is, hangt af van de dag waarop iemand kijkt. Tot dat
 * berekend is, staat er de vaste week.
 */

import { useMemo, useSyncExternalStore } from 'react'

import { WEEK, naarTijd, type Dagdeel, type Uitzondering } from '@/content/openingstijden'
import { inNederland, komendeWeek } from '@/lib/openingstijden'

type Props = {
  uitzonderingen?: Uitzondering[]
  /** 'licht' voor een kaart op een lichte achtergrond, 'donker' voor de voettekst. */
  ondergrond: 'licht' | 'donker'
  className?: string
}

const STIJL = {
  licht: {
    rij: 'border-t border-ivoor-rand',
    cel: 'py-2.5',
    dag: 'text-tekst-zacht',
    tijd: 'text-right text-tekst',
    afwijkend: 'text-messing-diep font-semibold',
    reden: 'text-tekst-zacht',
    kop: 'text-messing-diep',
  },
  donker: {
    rij: '',
    cel: 'py-1',
    dag: 'text-tekst-licht-zacht',
    tijd: 'text-tekst-licht',
    afwijkend: 'text-messing font-semibold',
    reden: 'text-tekst-licht-zacht',
    kop: 'text-messing',
  },
} as const

function tijden(dagdelen: Dagdeel[]): string {
  const deel = dagdelen[0]
  return deel ? `${naarTijd(deel.van)} - ${naarTijd(deel.tot)}` : 'gesloten'
}

/** De datum van vandaag in Nederland, bijgewerkt zolang de pagina openstaat. */
function useVandaag(): string | null {
  return useSyncExternalStore(
    (opWijziging) => {
      const klok = setInterval(opWijziging, 60_000)
      return () => clearInterval(klok)
    },
    () => inNederland(new Date()).datum,
    () => null,
  )
}

export function Openingstijden({ uitzonderingen = [], ondergrond, className = '' }: Props) {
  const stijl = STIJL[ondergrond]
  const vandaag = useVandaag()
  // Opnieuw rekenen hoeft alleen als de dag verandert.
  const week = useMemo(
    () => (vandaag ? komendeWeek(new Date(`${vandaag}T12:00:00Z`), uitzonderingen) : null),
    [vandaag, uitzonderingen],
  )

  if (!week) {
    return (
      <table className={`w-full text-basis ${className}`}>
        <caption className="alleen-voor-schermlezers">Onze openingstijden per dag</caption>
        <tbody>
          {WEEK.map((dag) => (
            <tr key={dag.dag} className={`align-baseline ${stijl.rij}`}>
              <th scope="row" className={`${stijl.cel} pr-4 text-left font-normal ${stijl.dag}`}>
                {dag.naam}
              </th>
              <td className={`${stijl.cel} whitespace-nowrap tabular-nums ${stijl.tijd}`}>{tijden(dag.dagdelen)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    )
  }

  return (
    <div className={className}>
      <p className={`mb-2 text-bijschrift font-semibold ${stijl.kop}`}>Let op: deze week andere tijden</p>
      <table className="w-full text-basis">
        <caption className="alleen-voor-schermlezers">Onze openingstijden de komende zeven dagen</caption>
        <tbody>
          {week.map((regel) => (
            <tr key={regel.datum} className={`align-baseline ${stijl.rij}`}>
              <th
                scope="row"
                className={`${stijl.cel} pr-4 text-left font-normal ${regel.afwijking ? stijl.afwijkend : stijl.dag}`}
              >
                {regel.vandaag ? `vandaag (${regel.label.split(' ')[0]})` : regel.label}
                {regel.afwijking && (
                  <span className={`block text-bijschrift font-normal ${stijl.reden}`}>{regel.afwijking}</span>
                )}
              </th>
              <td
                className={`${stijl.cel} whitespace-nowrap tabular-nums ${stijl.tijd} ${regel.afwijking ? stijl.afwijkend : ''}`}
              >
                {tijden(regel.dagdelen)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
