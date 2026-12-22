'use client'

/**
 * De openingsstatus bovenaan de homepage, als knop: een tik en de
 * openingstijden klappen eronder open. Zo hoeft niemand naar beneden te
 * scrollen om te zien wanneer de winkel open is.
 *
 * Een gewone knop met aria-expanded, dus ook met het toetsenbord en een
 * schermlezer te gebruiken. Het openklappen is alleen een zachte overgang in
 * opacity; bij "minder beweging" staat het er meteen.
 */

import { useId, useState } from 'react'

import { OpeningsStatus } from '@/components/OpeningsStatus'
import { Openingstijden } from '@/components/Openingstijden'
import type { Uitzondering } from '@/content/openingstijden'

export function TijdenUitklap({ uitzonderingen }: { uitzonderingen: Uitzondering[] }) {
  const [open, setOpen] = useState(false)
  const paneelId = useId()

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={paneelId}
        className="group -mx-3 inline-flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 rounded-zacht px-3 py-1 text-left transition-colors hover:bg-ivoor/5"
      >
        <OpeningsStatus als="span" maat="hero" uitzonderingen={uitzonderingen} />
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-bijschrift text-tekst-licht-zacht group-hover:text-tekst-licht">
          <span>{open ? 'Verberg tijden' : 'Alle tijden'}</span>
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          >
            <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </button>

      <div
        id={paneelId}
        hidden={!open}
        className="uitklap-in mt-4 max-w-md rounded-kaart border border-inkt-rand bg-inkt/85 p-5 backdrop-blur-md"
      >
        <Openingstijden ondergrond="donker" uitzonderingen={uitzonderingen} />
      </div>
    </div>
  )
}
