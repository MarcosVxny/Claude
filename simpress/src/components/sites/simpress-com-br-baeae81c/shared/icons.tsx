export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.1" className={className} aria-hidden>
      <circle cx="9" cy="9" r="7" />
      <path d="M14 14l4.7 4.7" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden>
      <path d="M1 7h12M8 2l5 5-5 5" />
    </svg>
  );
}

export function ChevronIcon({ dir, className }: { dir: "left" | "right"; className?: string }) {
  return (
    <svg width="14" height="22" viewBox="0 0 14 22" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <path d={dir === "left" ? "M12 1L2 11l10 10" : "M2 1l10 10L2 21"} />
    </svg>
  );
}

export function MenuIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden>
      <rect y="9" width="20" height="2" />
      <rect y="3" width="20" height="2" />
      <rect y="15" width="20" height="2" />
    </svg>
  );
}

export function CloseIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" className={className} aria-hidden>
      <path d="M1 1l18 18M19 1L1 19" />
    </svg>
  );
}

export function FacebookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#002d6f" aria-hidden>
      <path d="M14 8V6.5c0-.7.2-1 1.2-1H17V2h-2.7C11.2 2 10 3.7 10 6v2H7.5v3.5H10V22h4V11.5h2.7L17 8z" />
    </svg>
  );
}
export function LinkedinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#002d6f" aria-hidden>
      <path d="M4.5 9h3.7v12H4.5zM6.3 3a2.1 2.1 0 110 4.2 2.1 2.1 0 010-4.2zM10.5 9h3.5v1.7c.6-1 1.8-2 3.7-2 3.8 0 4.3 2.5 4.3 5.7V21h-3.7v-5.6c0-1.4 0-3.1-1.9-3.1s-2.2 1.500-2.2 3V21h-3.7z" />
    </svg>
  );
}
export function YoutubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#002d6f" aria-hidden>
      <path d="M22 8.200c-.2-1-.9-1.700-1.900-1.900C18.500 6 12 6 12 6s-6.500 0-8.100.3C3 6.500 2.200 7.200 2 8.200 1.700 9.800 1.700 12 1.700 12s0 2.200.3 3.800c.2 1 .9 1.700 1.900 1.900C5.500 18 12 18 12 18s6.500 0 8.100-.3c1-.2 1.700-.9 1.900-1.900.3-1.600.3-3.800.3-3.800s0-2.200-.3-3.800zM10 15V9l5.200 3z" />
    </svg>
  );
}
export function BlogIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#002d6f" aria-hidden>
      <path d="M4 3h12a4 4 0 014 4v2h-3V7a1 1 0 00-1-1H4zM4 21V3h3v18zM9 12h11v3a6 6 0 01-6 6H9z" />
    </svg>
  );
}
export function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#002d6f" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.500" cy="6.500" r="1" fill="#002d6f" stroke="none" />
    </svg>
  );
}
