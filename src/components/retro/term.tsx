'use client'

import type { ReactNode } from 'react'
import { Tooltip } from '@/components/motion/tooltip'

/* An inline glossary term: dotted underline, explanation on hover or focus. */
export function Term({ children, tip }: { children: ReactNode; tip: ReactNode }) {
  return (
    <Tooltip content={tip} side="top" arrow sideOffset={8} className="r-tip">
      <button type="button" className="r-term">
        {children}
      </button>
    </Tooltip>
  )
}
