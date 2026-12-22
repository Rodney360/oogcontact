'use client'

/**
 * Het klokje in de menubalk: op elke pagina met één klik de openingstijden.
 *
 * Het stipje erop is groen als de winkel nu open is. Het venster gaat dicht
 * met dezelfde knop, met Escape, met een klik ernaast en bij het wisselen van
 * pagina.
 */

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useId, useRef, useState } from 'react'

import { OpeningsStatus, useOpeningsStatus } from '@/components/OpeningsStatus'
import { Openingstijden } from '@/components/Openingstijden'
import type { Uitzondering } from '@/content/openingstijden'

export function TijdenKnop({ uitzonderingen }: { uitzonderingen: Uitzondering[] }) {
  const [open, setOpen] = useState(false)
  const status = useOpeningsStatus(uitzonderingen)
  const pad = usePathname()
  const [vorigPad, setVorigPad] = useState(pad)
  const paneelId = useId()
  const omhulsel = useRef<HTMLDivElement>(null)
  const knop = useRef<HTMLButtonElement>(null)

  // Naar een andere pagina: venster dicht (tijdens het opbouwen, zoals het menu).
  if (vorigPad !== pad) {
    setVorigPad(pad)
    if (open) setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const ernaast = (e: PointerEvent) => {
      if (!omhulsel.current?.contains(e.target as Node)) setOpen(false)
    }
    const toets = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      knop.current?.focus()
    }
    document.addEventListener('pointerdown', ernaast)
    document.addEventListener('keydown', toets)
    return () => {
      document.removeEventListener('pointerdown', ernaast)
      document.removeEventListener('keydown', toets)
    }
  }, [open])

  const stip = status === null ? null : status.open ? 'bg-open' : 'bg-tekst-licht-zacht'

  return (
    // Op een telefoon is het omhulsel niet `relative`: dan hangt het venster
    // aan de hele balk en staat het over de volle breedte, met een marge.
    <div ref={omhulsel} className="md:relative">
      <button
        ref={knop}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={paneelId}
        className="relative inline-flex size-11 items-center justify-center rounded-zacht text-ivoor transition-colors hover:bg-ivoor/10"
      >
        <span className="alleen-voor-schermlezers">
          Openingstijden{status ? `. ${status.tekst}` : ''}
        </span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6">
          <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {stip && (
          <span
            aria-hidden="true"
            className={`absolute right-1.5 top-1.5 size-2.5 rounded-full ring-2 ring-inkt ${stip}`}
          />
        )}
      </button>

      <div
        id={paneelId}
        hidden={!open}
        className="uitklap-in absolute inset-x-4 top-full mt-2 max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-kaart border border-inkt-rand bg-inkt-zacht p-5 shadow-2xl md:inset-x-auto md:right-0 md:w-[22rem]"
      >
        <p className="text-bijschrift font-semibold uppercase tracking-[0.14em] text-messing">Openingstijden</p>
        <OpeningsStatus uitzonderingen={uitzonderingen} className="mt-3 mb-4" />
        <Openingstijden ondergrond="donker" uitzonderingen={uitzonderingen} />
        <Link
          href="/contact/"
          className="mt-4 inline-flex min-h-11 items-center text-bijschrift text-messing underline underline-offset-4"
        >
          Adres en contact
        </Link>
      </div>
    </div>
  )
}
