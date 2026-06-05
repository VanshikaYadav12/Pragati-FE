import type { JSX, SVGAttributes } from 'react'

type IconDef = {
  fillByDefault: boolean
  body: JSX.Element
}

const ICONS = {
  shield: {
    fillByDefault: true,
    body: (
      <path d="M12 2 4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5l-8-3Zm-1.2 13.4-3.2-3.2 1.4-1.4 1.8 1.8 4.2-4.2 1.4 1.4-5.6 5.6Z" />
    ),
  },
  bolt: {
    fillByDefault: true,
    body: <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />,
  },
  palette: {
    fillByDefault: true,
    body: (
      <path d="M12 22a10 10 0 1 1 0-20 9 9 0 0 1 9 9c0 2.8-2.2 5-5 5h-1.8c-.7 0-1.2.5-1.2 1.2 0 .4.2.7.5 1 .4.3.5.8.5 1.3 0 1.4-1.2 2.5-2 2.5Zm-5-9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm3-4a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm3 4a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
    ),
  },
  headset: {
    fillByDefault: true,
    body: (
      <path d="M12 3a8 8 0 0 0-8 8v6a3 3 0 0 0 3 3h2v-8H5v-1a7 7 0 0 1 14 0v1h-4v8h3a3 3 0 0 0 3-3v-6a8 8 0 0 0-8-8Z" />
    ),
  },
  mail: {
    fillByDefault: true,
    body: (
      <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-11Zm2.2.5 6.3 4.7c.3.2.7.2 1 0L18.8 7H5.2Z" />
    ),
  },
  mapPin: {
    fillByDefault: false,
    body: (
      <>
        <path
          d="M12 21s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12Z"
          strokeWidth="1.8"
          stroke="currentColor"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9" r="2.4" strokeWidth="1.8" stroke="currentColor" fill="none" />
      </>
    ),
  },
  whatsapp: {
    fillByDefault: true,
    body: (
      <path d="M19.1 4.9A9.9 9.9 0 0 0 3.6 16.8L2.4 21.3l4.6-1.2A9.9 9.9 0 0 0 12 21.4h.1a9.9 9.9 0 0 0 7-16.5Zm-7 14.8H12a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-2.7.7.7-2.7-.2-.3a8.2 8.2 0 1 1 6.8 3.7Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5s0-.3 0-.5-.6-1.4-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.1 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3Z" />
    ),
  },
  globe: {
    fillByDefault: false,
    body: (
      <>
        <circle cx="12" cy="12" r="9" strokeWidth="1.8" stroke="currentColor" fill="none" />
        <path
          d="M3.5 12h17M12 3c2.3 2.4 3.5 5.4 3.5 9S14.3 18.6 12 21c-2.3-2.4-3.5-5.4-3.5-9S9.7 5.4 12 3Z"
          strokeWidth="1.8"
          stroke="currentColor"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  phone: {
    fillByDefault: true,
    body: (
      <path d="M6.6 3h2.3c.5 0 .9.3 1 .8l1 4.1c.1.5-.1 1-.5 1.3l-1.6 1.2a13 13 0 0 0 5.8 5.8l1.2-1.6c.3-.4.8-.6 1.3-.5l4.1 1c.5.1.8.5.8 1V18a3 3 0 0 1-3 3A15 15 0 0 1 4 6a3 3 0 0 1 3-3Z" />
    ),
  },
  arrowRight: {
    fillByDefault: false,
    body: (
      <path
        d="M5 12h13M13 6l6 6-6 6"
        strokeWidth="2"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  check: {
    fillByDefault: false,
    body: (
      <path
        d="M5 12.5 10 17l9-9"
        strokeWidth="2.2"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  spark: {
    fillByDefault: false,
    body: (
      <path
        d="M12 2v6m0 8v6M2 12h6m8 0h6M5 5l4 4m6 6 4 4M5 19l4-4m6-6 4-4"
        strokeWidth="1.8"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
      />
    ),
  },
  logo: {
    fillByDefault: true,
    body: (
      <>
        <path d="M3 12 12 3l9 9-9 9-9-9Z" fill="currentColor" opacity=".15" />
        <path d="M12 5.5 18.5 12 12 18.5 5.5 12 12 5.5Z" fill="currentColor" />
        <circle cx="12" cy="12" r="2.2" fill="#faf7f2" />
      </>
    ),
  },
  upload: {
    fillByDefault: false,
    body: (
      <path
        d="M7 16a4 4 0 0 1-.9-7.9 5.5 5.5 0 0 1 10.7-1A4.5 4.5 0 0 1 17 16h-2m-3 5V10m0 0-3 3m3-3 3 3"
        strokeWidth="1.8"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  close: {
    fillByDefault: false,
    body: (
      <path
        d="M6 6l12 12M18 6 6 18"
        strokeWidth="2"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
      />
    ),
  },
  menu: {
    fillByDefault: false,
    body: (
      <path
        d="M4 7h16M4 12h16M4 17h16"
        strokeWidth="2"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
      />
    ),
  },
  chevronDown: {
    fillByDefault: false,
    body: (
      <path
        d="M6 9l6 6 6-6"
        strokeWidth="2"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  image: {
    fillByDefault: false,
    body: (
      <path
        d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm0 11 5-5 4 4 3-3 5 5M9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
        strokeWidth="1.6"
        stroke="currentColor"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
} satisfies Record<string, IconDef>

export type IconName = keyof typeof ICONS

type IconProps = Omit<SVGAttributes<SVGSVGElement>, 'name'> & {
  name: IconName
  className?: string
  /** Override the icon's default fill behavior (mostly for backwards-compat). */
  strokeOnly?: boolean
}

export default function Icon({
  name,
  className = 'h-5 w-5',
  strokeOnly,
  ...rest
}: IconProps) {
  const def = ICONS[name]
  if (!def) {
    if (import.meta.env.DEV) {
      console.warn(`<Icon name="${String(name)}" /> is not a registered icon.`)
    }
    return null
  }
  const noFill = strokeOnly ?? !def.fillByDefault
  return (
    <svg
      viewBox="0 0 24 24"
      fill={noFill ? 'none' : 'currentColor'}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {def.body}
    </svg>
  )
}
