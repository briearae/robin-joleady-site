export function IconPlay() {
  return (
    <svg className="icon-play" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path fill="currentColor" d="M8.2 5.4v13.2L19 12 8.2 5.4z" />
    </svg>
  );
}

export function IconPause() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path fill="currentColor" d="M6.5 5h3.4v14H6.5zm7.6 0H17.5v14h-3.4z" />
    </svg>
  );
}

export function IconVolume() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M4 9h3.2L11 6.2v11.6L7.2 15H4V9z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        d="M14.5 9.2a3.4 3.4 0 0 1 0 5.6M16.8 7a6 6 0 0 1 0 10"
      />
    </svg>
  );
}

export function IconVolumeMuted() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path fill="currentColor" d="M4 9h3.2L11 6.2v11.6L7.2 15H4V9z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        d="M15 9.5 20 14.5M20 9.5 15 14.5"
      />
    </svg>
  );
}

export function IconClose() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        d="M6 6l12 12M18 6 6 18"
      />
    </svg>
  );
}

export function IconChevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      aria-hidden="true"
      style={direction === "right" ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.5 5.5 8 12l6.5 6.5"
      />
    </svg>
  );
}
