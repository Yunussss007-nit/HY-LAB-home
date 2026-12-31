import { useState } from 'react';
import {
  ArrowUpRight,
  Crosshair,
  Dices,
  FileText,
  Film,
  Image,
  Type,
} from 'lucide-react';
import type { LabApp } from '../data/apps';

interface AppTileProps {
  app: LabApp;
  layout: 'grid' | 'list';
}

function renderFallbackIcon(iconKey: LabApp['iconKey'], className: string) {
  switch (iconKey) {
    case 'image':
      return <Image className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'file':
      return <FileText className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'type':
      return <Type className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'film':
      return <Film className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'crosshair':
      return <Crosshair className={className} strokeWidth={1.6} aria-hidden="true" />;
    case 'dices':
    default:
      return <Dices className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function AppTile({ app, layout }: AppTileProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isDarkFallback = app.iconKey === 'film' || app.iconKey === 'crosshair';

  if (layout === 'list') {
    return (
      <a
        href={app.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${app.name} at ${app.domain}`}
        className="group flex flex-col gap-4 border-b border-[#E4E1D9] py-6 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#141413] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] sm:flex-row sm:items-center sm:gap-6"
      >
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-[#EAE8E1] sm:w-40">
          {!imgFailed ? (
            <img
              src={app.image}
              alt={app.imageAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${app.fallbackTone}`}
            >
              {renderFallbackIcon(
                app.iconKey,
                `h-7 w-7 ${isDarkFallback ? 'text-white/80' : 'text-[#141413]/60'}`
              )}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex items-center gap-2 text-xs text-[#615F57] tabular-nums">
            <span className="font-mono">{app.index}.</span>
            <span aria-hidden="true">·</span>
            <span>{app.categoryLabel}</span>
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-[#141413] transition-colors duration-150 group-hover:text-[#1D4ED8]">
            {app.name}
          </h3>
          <p className="max-w-xl text-sm leading-relaxed text-[#57554E]">{app.description}</p>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] transition-colors duration-150 group-hover:text-[#1D4ED8] whitespace-nowrap">
            Open App
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
          <span className="max-w-[200px] truncate font-mono text-xs text-[#706E65]">
            {app.domain}
          </span>
        </div>
      </a>
    );
  }

  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${app.name} at ${app.domain}`}
      className="group flex h-full flex-col rounded-2xl border border-[#E5E2DA] bg-white p-4 transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#C7C2B7] hover:shadow-[0_14px_34px_-22px_rgba(20,20,19,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] sm:p-5"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EAE8E1]">
        {!imgFailed ? (
          <img
            src={app.image}
            alt={app.imageAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${app.fallbackTone}`}
          >
            {renderFallbackIcon(
              app.iconKey,
              `h-9 w-9 ${isDarkFallback ? 'text-white/80' : 'text-[#141413]/60'}`
            )}
            <span
              className={`text-sm font-medium ${
                isDarkFallback ? 'text-white/85' : 'text-[#141413]/75'
              }`}
            >
              {app.name}
            </span>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-[#615F57] tabular-nums">
          <div className="flex items-center gap-2">
            <span className="font-mono">{app.index}.</span>
            <span aria-hidden="true">·</span>
            <span>{app.categoryLabel}</span>
          </div>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-[#615F57] transition-[transform,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-[#141413] transition-colors duration-150 group-hover:text-[#1D4ED8]">
          {app.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#57554E]">{app.description}</p>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#EFECE5] pt-4 text-xs">
          <span className="truncate font-mono text-[#6E6C64]">{app.domain}</span>
          <span className="shrink-0 font-medium text-[#141413] transition-colors duration-150 group-hover:text-[#1D4ED8] whitespace-nowrap">
            Visit Site
          </span>
        </div>
      </div>
    </a>
  );
}
