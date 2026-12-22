'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from './icons'

export type CaseItem = {
  category: string
  title: string
  problem: string
  solution: string
  tech: string[]
  result: string
  image: string
  alt: string
}

type Labels = {
  problem: string
  solution: string
  tech: string
  sample: string
  close: string
  prev: string
  next: string
  viewerLabel: string
}

const sized = (url: string, w: number) => url.replace(/w=\d+/, `w=${w}`)

/* Slide-projector grid + an image viewer that "projects" the selected case. */
export function CaseViewer({ items, labels }: { items: CaseItem[]; labels: Labels }) {
  const [index, setIndex] = useState<number | null>(null)
  const opener = useRef<HTMLButtonElement | null>(null)
  const closeBtn = useRef<HTMLButtonElement | null>(null)
  const dialog = useRef<HTMLDivElement | null>(null)

  const close = useCallback(() => {
    setIndex(null)
    opener.current?.focus()
  }, [])
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length]
  )

  useEffect(() => {
    if (index === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'ArrowLeft') step(-1)
      else if (e.key === 'Tab' && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>('button')
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index === null, close, step])

  const current = index === null ? null : items[index]

  return (
    <>
      <div className="r-slides">
        {items.map((item, i) => (
          <button
            key={item.title}
            type="button"
            className="r-slide"
            onClick={(e) => {
              opener.current = e.currentTarget
              setIndex(i)
            }}
            aria-haspopup="dialog"
          >
            <span className="ph">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sized(item.image, 800)} alt={item.alt} loading="lazy" />
            </span>
            <span className="cap">
              <span className="meta r-lbl">
                <span>Slide {i + 1}</span>
                <span>{item.category}</span>
              </span>
              <span className="h">{item.title}</span>
              <span className="res">{item.result.split(' / ')[0]}</span>
            </span>
          </button>
        ))}
      </div>

      {current &&
        index !== null &&
        createPortal(
          <div
            className="r-viewer-backdrop"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) close()
            }}
          >
            <div
              ref={dialog}
              className="r-viewer"
              role="dialog"
              aria-modal="true"
              aria-label={`${labels.viewerLabel} ${index + 1} / ${items.length}`}
            >
              <div className="r-v-top">
                <span className="r-v-count r-lbl" aria-live="polite">
                  Projecting · {index + 1} / {items.length}
                </span>
                <button
                  ref={closeBtn}
                  type="button"
                  className="r-v-btn"
                  onClick={close}
                  aria-label={labels.close}
                >
                  <Icon name="x" />
                </button>
              </div>

              <div className="r-v-main">
                <div className="r-v-big">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img key={current.image} src={sized(current.image, 1400)} alt={current.alt} />
                </div>
                <div className="r-v-info">
                  <span className="r-sample">{labels.sample}</span>
                  <h3>{current.title}</h3>
                  <div className="r-v-row">
                    <b>{labels.problem}</b>
                    {current.problem}
                  </div>
                  <div className="r-v-row">
                    <b>{labels.solution}</b>
                    {current.solution}
                  </div>
                  <div className="r-v-row">
                    <b>{labels.tech}</b>
                    {current.tech.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="r-v-bottom">
                <button type="button" className="r-v-btn" onClick={() => step(-1)} aria-label={labels.prev}>
                  <Icon name="left" />
                </button>
                <p>{current.result}</p>
                <button type="button" className="r-v-btn" onClick={() => step(1)} aria-label={labels.next}>
                  <Icon name="arrow" />
                </button>
              </div>

              <div className="r-v-strip">
                {items.map((item, i) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-current={i === index}
                    aria-label={`${i + 1}. ${item.title}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={sized(item.image, 200)} alt="" />
                  </button>
                ))}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  )
}
