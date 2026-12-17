export default function JourneyIllustration() {
  return (
    <svg viewBox="0 0 360 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" aria-hidden="true">
      <rect width="360" height="160" fill="#eef6f3" />
      <path d="M0 44H360M0 96H360M110 0V160M245 0V160" stroke="#d9ebe6" strokeWidth="1.2" />
      <path d="M62 66C108 98 158 58 202 62C242 66 266 96 298 112" stroke="#278d82" strokeWidth="2.5" strokeDasharray="5 5" />
      {/* Pin 1 */}
      <g transform="translate(50 40)">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 8.5 12 18 12 18s12-9.5 12-18c0-6.627-5.373-12-12-12Z" fill="#ff7b6b" />
        <circle cx="12" cy="11.5" r="4" fill="#ffffff" />
      </g>
      {/* Pin 2 */}
      <g transform="translate(188 36)">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 8.5 12 18 12 18s12-9.5 12-18c0-6.627-5.373-12-12-12Z" fill="#ff7b6b" />
        <circle cx="12" cy="11.5" r="4" fill="#ffffff" />
      </g>
      {/* Pin 3 */}
      <g transform="translate(284 86)">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 8.5 12 18 12 18s12-9.5 12-18c0-6.627-5.373-12-12-12Z" fill="#278d82" />
        <circle cx="12" cy="11.5" r="4" fill="#ffffff" />
      </g>
    </svg>
  );
}
