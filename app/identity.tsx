import { siGithub } from "simple-icons";

export function Monogram() {
  return (
    <a className="brand" href="#home" aria-label="Thanaruban Thanugaran, home">
      <span className="sr-only">TT</span>
      <svg aria-hidden="true" viewBox="0 0 52 32" fill="currentColor" width="52" height="32">
        <path d="M5.5 1H27l-1.4 6.6h-7L13.8 31H6.3L11.1 7.6h-7zM29.3 1h21.5l-1.4 6.6h-7L37.6 31h-7.5l4.8-23.4h-7z" />
        <circle cx="46.5" cy="27.5" r="3.8" fill="var(--accent)" />
      </svg>
    </a>
  );
}

export function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={siGithub.path} />
    </svg>
  );
}

export function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm3.1 3A1.95 1.95 0 1 0 6.1 7.9 1.95 1.95 0 1 0 6.1 4ZM4.4 9.4V20h3.4V9.4Zm5.5 0V20h3.4v-5.3c0-1.5.3-2.6 2-2.6 1.6 0 1.7 1.3 1.7 2.7V20h3.4v-5.9c0-3-1-5-3.9-5-1.6 0-2.7.8-3.3 1.8V9.4Z" />
    </svg>
  );
}

export function Asterisk() {
  return (
    <svg className="star" aria-hidden="true" width="32" height="32" viewBox="0 0 32 32">
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d="M16 0V32" transform={`rotate(${30 * i} 16 16)`} stroke="currentColor" strokeWidth="3.5" />
      ))}
    </svg>
  );
}
