// Marca do LND Digital: símbolo (folha + sinal digital) e nome.
export function SimboloLND({ className = 'size-10' }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="lnd-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9f99d" />
          <stop offset="1" stopColor="#84cc16" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#lnd-grad)" />
      <path d="M15 13v22h18" fill="none" stroke="#0a1a12" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 28c0-8 5-13 13-13 0 8-5 13-13 13z" fill="#0a1a12" />
    </svg>
  )
}

export default function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <SimboloLND className="size-10" />
      <span className="text-xl font-extrabold tracking-tight text-white">
        LND <span className="font-semibold text-lima-400">Digital</span>
      </span>
    </span>
  )
}
