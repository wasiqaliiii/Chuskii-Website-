export function Flower({
  size = 24,
  color = "currentColor",
  core = "var(--gold)",
  className = "",
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={i}
          cx="20"
          cy="10.5"
          rx="4.8"
          ry="9"
          transform={`rotate(${i * 45} 20 20)`}
          fill={color}
        />
      ))}
      <circle cx="20" cy="20" r="4" fill={core} />
    </svg>
  );
}
export function Icon({ type, size = 20 }) {
  const paths = {
    bag: (
      <>
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    leaf: (
      <>
        <path d="M20 3C9 3 4 8 5 14s13 8 15-11Z" />
        <path d="m4 21 11-12" />
      </>
    ),
    cup: (
      <>
        <path d="M4 9h13v4a6.5 6.5 0 0 1-13 0V9Zm13 0h1.5a3 3 0 0 1 0 6h-2M3 21h16M8 3v2m4-3v3" />
      </>
    ),
    pin: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    plus: <path d="M5 12h14M12 5v14" />,
    minus: <path d="M5 12h14" />,
    check: <path d="m4 12 5 5L20 6" />,
  };
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[type]}
    </svg>
  );
}
