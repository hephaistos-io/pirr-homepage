/** The πr² mark: a circle of radius r, its centre, a dotted outer circle and centre lines. */
export default function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg className="logo" aria-hidden="true" width={size} height={size} viewBox="0 0 34 34" fill="none" stroke="currentColor">
      <circle cx="17" cy="17" r="11" />
      <circle cx="17" cy="17" r="4" />
      <circle cx="17" cy="17" r="14.5" strokeDasharray="1 2.2" />
      <path d="M17 0v9M17 25v9M0 17h9M25 17h9" />
    </svg>
  )
}
