import type { SVGProps } from 'react'

/* One consistent 2px-stroke icon set for the retrofuturism world. */
const paths = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  left: <path d="M19 12H5M11 6l-6 6 6 6" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  lang: (
    <path d="M4 5h8M8 3v2M10 5c-1 4-3 7-6 9M6 9c1 2 3 4 6 5M13 20l4-9 4 9M14.5 17h5" />
  ),
  shield: (
    <>
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  check: (
    <>
      <path d="M9 11l3 3 8-8" />
      <path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9" />
    </>
  ),
  file: (
    <>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6M8 13h8M8 17h5" />
    </>
  ),
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
      <path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
} as const

export type IconName = keyof typeof paths

export function Icon({
  name,
  className = 'r-ico',
  ...rest
}: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
      {paths[name]}
    </svg>
  )
}

/* Googie sparkle: a four-point star. */
export function Spark({
  className = 'r-spark',
  style,
}: {
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <path
        d="M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z"
        fill="currentColor"
      />
    </svg>
  )
}

/* Night sky with orbit rings and sparkles, used behind dark sections. */
export function NightSky() {
  const spark =
    'M50 0 C54 36 64 46 100 50 C64 54 54 64 50 100 C46 64 36 54 0 50 C36 46 46 36 50 0Z'
  return (
    <svg
      className="sky"
      viewBox="0 0 1440 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="#8fc9c4" strokeWidth="1.2" opacity=".25">
        <ellipse cx="300" cy="560" rx="620" ry="200" />
        <ellipse cx="300" cy="560" rx="460" ry="140" />
      </g>
      <g fill="#f0b43c">
        <path d={spark} transform="translate(1180 60) scale(.4)" />
        <path d={spark} transform="translate(120 90) scale(.22)" />
        <path d={spark} transform="translate(640 40) scale(.16)" />
      </g>
      <g fill="#fbf6e9" opacity=".7">
        <circle cx="900" cy="120" r="2" />
        <circle cx="1320" cy="300" r="2" />
        <circle cx="420" cy="200" r="1.5" />
        <circle cx="760" cy="560" r="2" />
        <circle cx="60" cy="400" r="1.5" />
      </g>
    </svg>
  )
}

/* Section title: heading + supporting line, no eyebrow. */
export function SectionTitle({
  title,
  children,
  as: Tag = 'h2',
}: {
  title: React.ReactNode
  children?: React.ReactNode
  as?: 'h1' | 'h2'
}) {
  return (
    <div className="r-ttl">
      <Tag>{title}</Tag>
      {children ? <p>{children}</p> : null}
    </div>
  )
}
