import { ExternalLink } from "lucide-react";

export function OpenLinkButton({ href, label }: { href?: string; label: string }) {
  if (!href) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${label}`}
      className="inline-flex items-center gap-2 rounded-full border border-quest-stroke bg-white px-3 py-2 text-sm font-bold text-quest-teal transition hover:border-quest-teal"
    >
      <ExternalLink className="h-4 w-4" />
      Open Link
    </a>
  );
}
