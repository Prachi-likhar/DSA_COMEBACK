import { ExternalLink } from 'lucide-react';

export default function GoogleReportedBadge({ googleReported, compact = false }) {
  const sourceUrl = googleReported?.sourceUrl?.trim();
  if (!sourceUrl) return null;

  const year = googleReported?.year ? ` · ${googleReported.year}` : '';

  return (
    <a
      href={sourceUrl}
      target="_blank"
      rel="noreferrer"
      title={`View candidate-reported source${year}`}
      className={`inline-flex items-center gap-1 rounded-full font-bold bg-[#0072CE]/10 text-[#0072CE] dark:bg-[#0072CE]/20 dark:text-[#7CC4FA] border border-[#0072CE]/25 hover:underline ${
        compact ? 'text-[10px] px-2 py-0.5' : 'text-[11px] px-2.5 py-0.5'
      }`}
    >
      <span>Reported by candidates{year}</span>
      <ExternalLink className={compact ? 'w-2.5 h-2.5' : 'w-3 h-3'} />
    </a>
  );
}
