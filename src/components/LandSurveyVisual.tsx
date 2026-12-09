import { Building2 } from 'lucide-react';

interface LandSurveyVisualProps {
  title: string;
  reference: string;
  landSize?: string;
  isLand?: boolean;
}

export function LandSurveyVisual({
  title,
  reference,
  landSize,
  isLand = false,
}: LandSurveyVisualProps) {
  if (isLand) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B1D3A] p-5 text-[#FAF8F4]">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 260"
          className="absolute inset-0 h-full w-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id={`grid-${reference}`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#D4A638"
                strokeWidth="0.4"
              />
            </pattern>
          </defs>
          <rect width="400" height="260" fill={`url(#grid-${reference})`} />
          <polygon
            points="75,55 315,45 335,195 90,210"
            fill="#132C54"
            fillOpacity="0.6"
            stroke="#D4A638"
            strokeWidth="1.5"
          />
          <circle cx="75" cy="55" r="3.5" fill="#D4A638" />
          <circle cx="315" cy="45" r="3.5" fill="#D4A638" />
          <circle cx="335" cy="195" r="3.5" fill="#D4A638" />
          <circle cx="90" cy="210" r="3.5" fill="#D4A638" />
          <path
            d="M 30 228 L 370 228"
            stroke="#FAF8F4"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <path
            d="M 45 35 L 45 240"
            stroke="#FAF8F4"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative flex items-center justify-between text-xs font-mono text-[#D4A638]">
          <span>SURVEY PLAN · {reference}</span>
          {landSize && <span className="tabular-nums">{landSize}</span>}
        </div>

        <div className="relative mt-auto">
          <p className="text-xs tracking-wider text-[#D1D5DB] uppercase">
            Titled Land Parcel
          </p>
          <p className="mt-1 line-clamp-1 font-display text-lg font-medium text-[#FAF8F4]">
            {title}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1D3A] to-[#132C54] p-6 text-center text-[#FAF8F4]">
      <Building2 className="h-10 w-10 text-[#D4A638]/75" aria-hidden="true" />
      <p className="mt-3 font-mono text-xs text-[#D4A638]">{reference}</p>
      <p className="mt-1 line-clamp-2 max-w-[24ch] font-display text-base font-medium text-[#FAF8F4]">
        {title}
      </p>
    </div>
  );
}
