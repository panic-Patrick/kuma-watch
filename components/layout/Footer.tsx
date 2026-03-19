import { Github } from "lucide-react";

// ⚠️ Please keep the "Built by panic-Patrick" credit visible.
// You're free to customize everything else — just leave the attribution in place.

export function Footer() {
  const imprintUrl = process.env.NEXT_PUBLIC_IMPRINT_URL;
  const privacyUrl = process.env.NEXT_PUBLIC_PRIVACY_URL;

  return (
    <footer className="py-6 mt-12 border-t border-[var(--foreground)]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-3 text-xs text-[var(--text-secondary)]">
        <span>Built by</span>
        <a
          href="https://github.com/panic-Patrick/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
        >
          <Github size={14} />
          panic-Patrick
        </a>
        {(imprintUrl || privacyUrl) && (
          <span className="text-[var(--foreground)]/20">|</span>
        )}
        {imprintUrl && (
          <a
            href={imprintUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent)] transition-colors"
          >
            Imprint
          </a>
        )}
        {privacyUrl && (
          <a
            href={privacyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent)] transition-colors"
          >
            Privacy
          </a>
        )}
      </div>
    </footer>
  );
}
