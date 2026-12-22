'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Bookshelf, type BookshelfBook } from '@/components/motion/bookshelf'
import { EASE_OUT } from '@/lib/beui/ease'

export type ShelfService = {
  id: string
  /** Short label printed on the spine, under the title. */
  spine: string
  title: string
  desc: string
  features: string[]
}

/* Cloth colours from the retro palette; text picked for contrast on each. */
const CLOTH = [
  { color: '#16233f', textColor: '#fbf6e9' },
  { color: '#f0b43c', textColor: '#16233f' },
  { color: '#1f7880', textColor: '#fbf6e9' },
]

/* Services as a shelf of field manuals: pull one out and its brief opens
   beside it. One manual is always out, so the brief never goes blank. */
export function ServicesShelf({
  services,
  shelfLabel,
}: {
  services: ShelfService[]
  shelfLabel: string
}) {
  const [openId, setOpenId] = useState(services[0]?.id ?? null)
  const reduce = useReducedMotion()
  /* Narrow screens get a shorter shelf so all three manuals fit. */
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 560px)')
    const sync = () => setNarrow(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  const active = services.find((s) => s.id === openId) ?? services[0]

  const books: BookshelfBook[] = services.map((s, i) => ({
    id: s.id,
    title: s.title,
    author: s.spine,
    thickness: narrow ? 50 : 66,
    ...CLOTH[i % CLOTH.length],
  }))

  return (
    <div className="r-shelf-grid">
      <div className="r-shelf">
        <Bookshelf
          books={books}
          value={openId}
          onValueChange={(id) => {
            if (id) setOpenId(id)
          }}
          height={narrow ? 270 : 360}
          coverRatio={0.7}
          gap={4}
          openGap={narrow ? 10 : 18}
          labels={{ label: shelfLabel, bookWithAuthor: '{title}' }}
        />
        <div className="r-shelf-plank" aria-hidden="true" />
      </div>

      <div className="r-shelf-brief" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={active.id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
          >
            <h3>{active.title}</h3>
            <p>{active.desc}</p>
            <ul>
              {active.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  )
}
