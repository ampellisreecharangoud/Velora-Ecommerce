// The VELORA wordmark. The last letter is the first one turned upside down,
// so the name opens and closes with the same shape.
function Logo({ className = 'h-5' }) {
  return (
    <svg
      viewBox="0 0 126 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeMiterlimit="8"
      className={className}
      role="img"
      aria-label="VELORA"
    >
      <path d="M2 2 10 21 18 2" />
      <path d="M38 3.2H28.2v17.6H38M28.2 12h8.4" />
      <path d="M47.2 2v18.8H57" />
      <circle cx="73" cy="12" r="9" />
      <path d="M92.2 22V3.2h5.6a5 5 0 0 1 0 10h-5.6M98 13.2l5.4 8.8" />
      <path d="M108 22 116 3 124 22" />
    </svg>
  )
}

export default Logo
