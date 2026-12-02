import type { CSSProperties } from "react"

export default function ChristmasTree({ size = 30, style }: { size?: number; style?: CSSProperties }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      style={{ display: "block", flexShrink: 0, pointerEvents: "none", ...style }}
    >
      <circle cx="16" cy="16" r="15.5" fill="#101b16" stroke="#a88a50" />
      <path d="M14.6 22.7h2.8v3.4h-2.8z" fill="#b17b4b" />
      <path d="m16 9-5.6 7.4h2.1l-5 7.3h17l-5-7.3h2.1z" fill="#4fae7f" />
      <path d="M16 9v14.7h8.5l-5-7.3h2.1z" fill="#2d805a" />
      <path d="m16 4 1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" fill="#ffe09a" />
      <circle cx="14.1" cy="15.2" r="1.15" fill="#ffe09a" />
      <circle cx="18.2" cy="18.4" r="1.25" fill="#ff8c80" />
      <circle cx="12.3" cy="21.1" r="1.2" fill="#ff8c80" />
      <circle cx="20.9" cy="21.8" r="0.9" fill="#ffe09a" />
    </svg>
  )
}
