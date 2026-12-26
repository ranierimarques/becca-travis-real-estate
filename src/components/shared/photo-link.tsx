import Link from 'next/link'

export function PhotoLink({ id, label }: { id: string; label: string }) {
  return (
    <Link
      href={`/photography#${id}`}
      aria-label={`${label} — photograph and credits`}
      title="Photograph and credits"
      style={{
        color: 'inherit',
        fontSize: 'max(0.8125rem, 1em)',
        fontWeight: 400,
        textDecoration: 'underline',
        textDecorationColor: 'currentColor',
        textUnderlineOffset: '0.2em',
      }}
    >
      {label}
    </Link>
  )
}
