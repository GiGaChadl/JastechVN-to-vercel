'use client'

import { useEffect, useState } from 'react'
import { SplitFlap } from '@/components/motion/split-flap'

/* Departure-board clock for the two offices. Renders the business-start
   times (09:00 / 07:00) on the server, then flips to the live local time. */
const fmt = (tz: string) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false })

const TILE =
  'h-[1.5em] w-[0.95em] rounded-[0.12em] bg-[var(--r-navy)] text-[var(--r-paper)] shadow-[0_2px_3px_rgba(22,35,63,.25)]'

export function TzBoard({ tokyo, hanoi, gap, liveLabel }: { tokyo: string; hanoi: string; gap: string; liveLabel: string }) {
  const [now, setNow] = useState<{ tokyo: string; hanoi: string } | null>(null)

  useEffect(() => {
    const tk = fmt('Asia/Tokyo')
    const hn = fmt('Asia/Ho_Chi_Minh')
    const tick = () => {
      const d = new Date()
      setNow({ tokyo: tk.format(d), hanoi: hn.format(d) })
    }
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])

  const cell = (value: string, label: string, delay = 0) => (
    <div>
      <SplitFlap
        value={value}
        length={5}
        delay={delay}
        className="r-flap"
        tileClassName={TILE}
      />
      {label}
    </div>
  )

  return (
    <div className="r-tz">
      {cell(now?.tokyo ?? '09:00', tokyo)}
      {cell(now?.hanoi ?? '07:00', hanoi, 0.15)}
      {cell('2H', gap)}
      <p className="r-tz-note">{liveLabel}</p>
    </div>
  )
}
