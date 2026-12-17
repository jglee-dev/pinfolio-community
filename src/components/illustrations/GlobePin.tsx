export default function GlobePinIllustration() {
  return (
    <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-32 w-40 sm:h-36 sm:w-44" aria-hidden="true">
      {/* Sparkles */}
      <path d="M36 42L38.5 47.5L44 50L38.5 52.5L36 58L33.5 52.5L28 50L33.5 47.5L36 42Z" fill="#B6DDD4" />
      <path d="M148 92L149.8 96.2L154 98L149.8 99.8L148 104L146.2 99.8L142 98L146.2 96.2L148 92Z" fill="#B6DDD4" />
      <circle cx="48" cy="108" r="2.5" fill="#C9E6DF" />

      {/* Orbit path */}
      <ellipse
        cx="90"
        cy="74"
        rx="68"
        ry="20"
        transform="rotate(-14 90 74)"
        stroke="var(--color-brand-secondary)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Globe body */}
      <circle cx="90" cy="74" r="42" fill="var(--color-brand-mint-surface)" stroke="var(--color-brand-secondary)" strokeWidth="2" />
      {/* Simple continents */}
      <path d="M66 64C72 60 79 62 82 68C84 72 79 77 75 81C72 84 71 91 67 93C61 90 56 83 56 76C56 70 61 67 66 64Z" fill="#A4D5CA" />
      <path d="M95 54C104 51 114 55 119 63C122 69 116 74 110 75C105 76 101 82 97 84C92 80 91 73 92 66C92 61 91 56 95 54Z" fill="#A4D5CA" />
      <path d="M104 86C111 85 117 89 116 96C114 102 108 106 101 104C98 101 98 94 100 90C101 88 102 86 104 86Z" fill="#A4D5CA" />

      {/* Coral Map Pin */}
      <g transform="translate(106 18)">
        <ellipse cx="14" cy="40" rx="8" ry="2.5" fill="var(--color-brand-secondary)" fillOpacity="0.18" />
        <path
          d="M14 2C6.8 2 1 7.8 1 15C1 24.4 14 39 14 39C14 39 27 24.4 27 15C27 7.8 21.2 2 14 2Z"
          fill="var(--color-accent-coral)"
          stroke="#D65242"
          strokeWidth="1.8"
        />
        <circle cx="14" cy="14.5" r="5" fill="#FFFFFF" />
      </g>
    </svg>
  );
}
