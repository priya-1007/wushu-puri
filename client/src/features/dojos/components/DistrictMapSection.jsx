import { isSafeExternalUrl } from '../../../services/mediaService';

/**
 * Interactive Puri District Dojo Locator SVG map synced with locality selection.
 */
export default function DistrictMapSection({
  mapConfig,
  selectedLocality,
  onSelectLocality,
  onOpenDojo,
}) {
  if (!mapConfig?.showDistrictMap) return null;

  const activeDojo =
    selectedLocality !== 'all'
      ? mapConfig.dojos.find((d) => d.locationLocality === selectedLocality)
      : null;

  const rawMapUrl = activeDojo
    ? activeDojo.mapLocationLink
    : 'https://maps.google.com/?q=Puri,Odisha';
  const activeMapUrl = isSafeExternalUrl(rawMapUrl)
    ? rawMapUrl.trim()
    : 'https://maps.google.com/?q=Puri,Odisha';
  const activeMapLabel = activeDojo ? activeDojo.mapMarkerLabel : 'Puri District, Odisha';

  return (
    <div
      id="dojo-map-card"
      className="mt-gutter-xl bg-surface dark:bg-surface-dark-elevated rounded-xl overflow-hidden shadow-md border border-outline dark:border-outline-dark grid grid-cols-1 lg:grid-cols-12"
    >
      <div className="lg:col-span-4 p-gutter-lg bg-deep-dark-teal text-on-deep-dark-teal flex flex-col justify-between gap-gutter-md">
        <div>
          <h3 className="font-headline text-headline-md text-on-deep-dark-teal">
            {mapConfig.mapSectionHeading}
          </h3>
          <p className="font-body text-body-sm text-on-dark-muted mt-1">
            Tap a zone below or click a map pin to focus on that training centre across Puri
            district.
          </p>

          <div
            className="mt-gutter-md flex flex-col gap-2 max-h-72 overflow-y-auto pr-1"
            role="group"
            aria-label="Map zone pins"
          >
            <button
              type="button"
              onClick={() => onSelectLocality('all')}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg font-label text-label-md flex items-center justify-between transition-colors ${
                selectedLocality === 'all'
                  ? 'bg-temple-gold text-on-temple-gold'
                  : 'bg-surface-dark-elevated/80 text-on-deep-dark-teal border border-outline-dark hover:border-temple-gold'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  map
                </span>
                All Puri District Centres
              </span>
              <span className="font-mono text-mono-sm">
                {mapConfig.dojos.length} Dojo{mapConfig.dojos.length === 1 ? '' : 's'}
              </span>
            </button>

            {mapConfig.dojos.map((dojo) => {
              const isActive = selectedLocality === dojo.locationLocality;
              return (
                <button
                  key={dojo.id}
                  type="button"
                  onClick={() => onSelectLocality(dojo.locationLocality)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg font-label text-label-md flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-temple-gold text-on-temple-gold'
                      : 'bg-surface-dark-elevated/80 text-on-deep-dark-teal border border-outline-dark hover:border-temple-gold'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <span
                      className={`material-symbols-outlined text-title-md ${
                        isActive ? 'text-on-temple-gold' : 'text-temple-gold'
                      }`}
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                    <span className="truncate">{dojo.mapMarkerLabel}</span>
                  </span>
                  <span
                    className={`font-mono text-mono-sm shrink-0 ${
                      isActive
                        ? 'text-on-temple-gold'
                        : dojo.mapRegionTag === 'HQ'
                          ? 'text-temple-gold'
                          : 'text-on-dark-muted'
                    }`}
                  >
                    {dojo.mapRegionTag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-gutter-sm border-t border-outline-dark flex items-center justify-between gap-gutter-sm">
          <span className="font-mono text-mono-sm text-temple-gold truncate">{activeMapLabel}</span>
          <a
            href={activeMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-label text-label-md text-on-deep-dark-teal hover:text-temple-gold shrink-0 transition-colors"
          >
            Open Map
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              open_in_new
            </span>
          </a>
        </div>
      </div>

      <div className="lg:col-span-8 relative min-h-[360px] lg:min-h-[420px] bg-teal-tint dark:bg-surface-dark overflow-hidden flex items-center justify-center">
        <svg
          viewBox="0 0 800 440"
          className="w-full h-full object-cover select-none"
          role="img"
          aria-label="Interactive map of Puri District Wushu Dojos"
        >
          <defs>
            <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E4A52" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0B2E33" stopOpacity="0.38" />
            </linearGradient>
            <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#0B2E33"
                strokeOpacity="0.07"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect width="800" height="440" fill="url(#mapGrid)" />

          <path
            d="M 0 365 Q 180 345 340 325 T 650 280 L 800 245 L 800 440 L 0 440 Z"
            fill="url(#seaGrad)"
          />
          <path
            d="M 0 365 Q 180 345 340 325 T 650 280 L 800 245"
            fill="none"
            stroke="#C89B3C"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            opacity="0.7"
          />
          <text
            x="580"
            y="395"
            fill="#0B2E33"
            fillOpacity="0.45"
            fontFamily="Spline Sans Mono, monospace"
            fontSize="13"
            letterSpacing="3"
          >
            BAY OF BENGAL
          </text>

          <path
            d="M 270 315 L 250 185 L 235 65"
            fill="none"
            stroke="#0B2E33"
            strokeOpacity="0.25"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 270 315 Q 420 300 575 265"
            fill="none"
            stroke="#C89B3C"
            strokeOpacity="0.55"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 250 185 Q 410 155 540 135"
            fill="none"
            stroke="#0B2E33"
            strokeOpacity="0.22"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M 540 135 L 575 265"
            fill="none"
            stroke="#0B2E33"
            strokeOpacity="0.2"
            strokeWidth="3.5"
            strokeDasharray="5 5"
          />

          <text
            x="155"
            y="135"
            fill="#0B2E33"
            fillOpacity="0.5"
            fontFamily="Spline Sans Mono, monospace"
            fontSize="10"
          >
            NH-316
          </text>
          <text
            x="395"
            y="290"
            fill="#0B2E33"
            fillOpacity="0.55"
            fontFamily="Spline Sans Mono, monospace"
            fontSize="10"
          >
            MARINE DRIVE
          </text>

          {(() => {
            const groupedPins = Object.values(
              mapConfig.dojos.reduce((acc, dojo) => {
                const key = dojo.locationLocality || dojo.id;
                if (!acc[key]) {
                  acc[key] = {
                    locality: dojo.locationLocality,
                    primaryDojo: dojo,
                    count: 0,
                  };
                }
                acc[key].count += 1;
                return acc;
              }, {}),
            );

            return groupedPins.map(({ locality, primaryDojo, count }) => {
              const coords = primaryDojo.mapCoords || { x: 400, y: 220 };
              const isHighlighted =
                selectedLocality === 'all'
                  ? primaryDojo.id === 'puri-sadar'
                  : selectedLocality === locality;
              const pinLabel = count > 1 ? `${locality} (${count})` : primaryDojo.mapMarkerLabel;

              return (
                <g
                  key={locality || primaryDojo.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Focus ${pinLabel}`}
                  onClick={() => {
                    onSelectLocality(locality);
                    if (count === 1) {
                      onOpenDojo?.(primaryDojo.id);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectLocality(locality);
                      if (count === 1) {
                        onOpenDojo?.(primaryDojo.id);
                      }
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                  transform={`translate(${coords.x}, ${coords.y})`}
                >
                  <circle
                    r={isHighlighted ? 26 : 22}
                    fill={isHighlighted ? '#C89B3C' : '#0B2E33'}
                    fillOpacity={isHighlighted ? 0.28 : 0.12}
                  />
                  <circle
                    r={isHighlighted ? 13 : 11}
                    fill={isHighlighted ? '#C89B3C' : '#0B2E33'}
                    stroke={isHighlighted ? '#0B2E33' : '#C89B3C'}
                    strokeWidth={isHighlighted ? 3 : 2.5}
                  />
                  <text
                    x="18"
                    y="4"
                    fill="#0B2E33"
                    fontFamily="Instrument Sans, sans-serif"
                    fontWeight="700"
                    fontSize={isHighlighted ? '14' : '13'}
                  >
                    {pinLabel}
                  </text>
                </g>
              );
            });
          })()}
        </svg>

        <a
          href={activeMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-4 right-4 px-3.5 py-2 rounded-lg bg-deep-dark-teal/95 text-on-deep-dark-teal border border-temple-gold/60 shadow-md font-label text-label-md inline-flex items-center gap-1.5 hover:bg-temple-gold hover:text-on-temple-gold transition-colors"
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            near_me
          </span>
          <span>Open in Google Maps</span>
        </a>
      </div>
    </div>
  );
}
