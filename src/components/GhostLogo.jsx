export default function GhostLogo({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 2C9.373 2 4 7.373 4 14v14l3.5-3 3.5 3 3.5-3 3.5 3 3.5-3 3.5 3V14C28 7.373 22.627 2 16 2z"
        fill="#6d5dfc"
        opacity="0.15"
      />
      <path
        d="M16 2C9.373 2 4 7.373 4 14v14l3.5-3 3.5 3 3.5-3 3.5 3 3.5-3 3.5 3V14C28 7.373 22.627 2 16 2z"
        stroke="#6d5dfc"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="2" fill="#6d5dfc" />
      <circle cx="20" cy="13" r="2" fill="#6d5dfc" />
    </svg>
  )
}
