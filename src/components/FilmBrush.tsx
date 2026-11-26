import { useId } from "react";

const strokes = [
  {
    cut: "M0 -47 C -5 27 105 79 82 155 S -108 241 -178 332 Q -230 391 -217 477",
    bristles: "M-14 -34 C -35 44 87 89 66 151 S -122 221 -193 326 Q -250 381 -248 460 M17 -32 C 9 30 131 85 106 166 S -82 264 -150 341 Q -187 390 -183 435",
    width: 104,
  },
  {
    cut: "M80 142 C 157 105 257 130 315 218 S 308 362 433 438 Q 511 497 513 604",
    bristles: "M88 119 C 172 83 277 117 337 205 S 330 353 448 420 Q 531 476 539 581 M93 164 C 167 135 234 160 291 233 S 283 385 407 455 Q 486 516 482 583",
    width: 128,
  },
  {
    cut: "M-89 268 C -157 231 -268 245 -346 329 S -423 507 -319 578 Q -154 694 117 609",
    bristles: "M-119 239 C -204 216 -304 242 -371 316 S -455 509 -337 600 Q -166 714 74 652 M-112 292 C -177 271 -246 268 -321 348 S -386 498 -298 556 Q -145 653 93 578",
    width: 148,
  },
];

export function FilmBrush() {
  const id = useId();

  return (
    <svg className="film-brush" viewBox="0 0 1000 800" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <filter id={`${id}-grain`} x="-550" y="-120" width="1200" height="940" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".046 .15" numOctaves="2" seed="8" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="16" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <radialGradient id={`${id}-contact`}>
          <stop stopColor="var(--text)" />
          <stop offset=".24" stopColor="var(--ember)" stopOpacity=".78" />
          <stop offset=".53" stopColor="var(--rust)" stopOpacity=".36" />
          <stop offset="1" stopColor="var(--rust)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-ink`} x1="0" y1="0" x2="0" y2="670" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--ember)" />
          <stop offset=".49" stopColor="var(--rust)" />
          <stop offset=".8" stopColor="var(--ember)" stopOpacity=".55" />
          <stop offset="1" stopColor="var(--rust)" stopOpacity=".15" />
        </linearGradient>
        {strokes.map(({ cut, bristles }, index) => (
          <g key={cut}>
            <path id={`${id}-cut-${index}`} d={cut} pathLength="1" />
            <path id={`${id}-bristles-${index}`} d={bristles} pathLength="1" />
          </g>
        ))}
        <mask id={`${id}-veil`} x="0" y="0" width="1000" height="800" maskUnits="userSpaceOnUse">
          <rect width="1000" height="800" fill="white" />
          {/* Black strokes erase the veil and expose the live footage underneath. */}
          <g className="film-brush-origin" fill="none" stroke="black" strokeLinecap="round" filter={`url(#${id}-grain)`}>
            {strokes.map(({ cut, width }, index) => (
              <g key={cut} className="film-brush-pass">
                <use className="film-brush-draw" href={`#${id}-cut-${index}`} strokeWidth={width} />
                <use className="film-brush-draw" href={`#${id}-bristles-${index}`} strokeWidth="11" opacity=".58" />
              </g>
            ))}
          </g>
        </mask>
      </defs>
      <rect className="film-brush-veil" width="1000" height="800" fill="var(--surface)" mask={`url(#${id}-veil)`} />
      <g className="film-brush-origin" fill="none" strokeLinecap="round">
        <ellipse className="film-brush-contact" cy="6" rx="40" ry="41" fill={`url(#${id}-contact)`} />
        <g filter={`url(#${id}-grain)`}>
          {strokes.map(({ cut }, index) => (
            <g key={cut} className="film-brush-pass">
              <use className="film-brush-draw film-brush-ink" href={`#${id}-bristles-${index}`} stroke={`url(#${id}-ink)`} strokeWidth="3" />
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}
