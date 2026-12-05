import { useId } from 'react';

/**
 * Animated hero illustration: a developer typing at a desk, with a code
 * editor that types itself out. Pure SVG + CSS animation, so it is crisp at
 * any width, costs no network request, and stops moving when the user has
 * `prefers-reduced-motion` set (handled globally in index.css).
 *
 * The viewBox is wide (2.4:1) and the SVG scales with `meet`, so the full
 * figure is always visible; nothing is ever cropped.
 */

const C = {
  skin: '#7a4b35',
  skinShade: '#5e3826',
  hair: '#1a1029',
  top: '#8b5cf6',
  topLight: '#9d74fb',
  topShade: '#6d28d9',
  trousers: '#3b2470',
  shoe: '#1a1029',
  chair: '#3a3156',
  chairDark: '#2a2340',
  desk: '#2b2540',
  deskEdge: '#3d3560',
  deskLeg: '#221d33',
  laptop: '#b8b3dd',
  laptopShade: '#8f8ab5',
  glow: '#c4b5fd',
  card: '#15121f',
  cardBorder: '#2e2747',
  muted: '#6b6589',
  keyword: '#a78bfa',
  string: '#6ee7b7',
  plain: '#cbd5e1',
  floor: '#2e2747',
};

/** Code lines as [indent, [width, colour][]] segments. */
const code: [number, [number, string][]][] = [
  [0, [[34, C.keyword], [52, C.plain], [26, C.keyword]]],
  [1, [[40, C.keyword], [60, C.plain], [20, C.muted]]],
  [2, [[28, C.plain], [70, C.string]]],
  [2, [[46, C.keyword], [38, C.plain], [30, C.muted]]],
  [1, [[18, C.muted]]],
  [1, [[52, C.keyword], [44, C.plain]]],
  [2, [[24, C.muted], [64, C.string], [18, C.muted]]],
  [2, [[36, C.plain], [40, C.keyword]]],
  [1, [[18, C.muted]]],
  [0, [[14, C.muted]]],
];

const styles = `
.av-hand-near { animation: av-type .34s ease-in-out infinite alternate; }
.av-hand-far  { animation: av-type .34s ease-in-out .17s infinite alternate; }
@keyframes av-type { from { transform: translateY(0); } to { transform: translateY(-4px); } }

.av-head { transform-box: fill-box; transform-origin: 40% 95%; animation: av-nod 6s ease-in-out infinite; }
@keyframes av-nod { 0%,100% { transform: rotate(0deg); } 40% { transform: rotate(-2.5deg); } 70% { transform: rotate(1deg); } }

.av-eye { transform-box: fill-box; transform-origin: center; animation: av-blink 5s infinite; }
@keyframes av-blink { 0%,94%,100% { transform: scaleY(1); } 96% { transform: scaleY(.1); } }

.av-line { transform-box: fill-box; transform-origin: left center; animation: av-reveal 10s cubic-bezier(.3,.7,.3,1) infinite both; }
@keyframes av-reveal {
  0% { transform: scaleX(0); opacity: 1; }
  6% { transform: scaleX(1); }
  88% { transform: scaleX(1); opacity: 1; }
  96%,100% { transform: scaleX(1); opacity: 0; }
}

.av-cursor { animation: av-blink-cursor 1.1s step-end infinite; }
@keyframes av-blink-cursor { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }

.av-steam { animation: av-steam 3.2s ease-out infinite; }
@keyframes av-steam { 0% { transform: translateY(6px); opacity: 0; } 30% { opacity: .55; } 100% { transform: translateY(-22px); opacity: 0; } }

.av-float { animation: av-float 7s ease-in-out infinite alternate; }
@keyframes av-float { from { transform: translateY(0); } to { transform: translateY(-8px); } }

.av-sway { transform-box: fill-box; transform-origin: 50% 100%; animation: av-sway 5s ease-in-out infinite alternate; }
@keyframes av-sway { from { transform: rotate(-3deg); } to { transform: rotate(3deg); } }

.av-screen { animation: av-screen 4s ease-in-out infinite alternate; }
@keyframes av-screen { from { opacity: .75; } to { opacity: 1; } }
`;

/**
 * `wide` shows the whole scene with the floating cards; `compact` frames just
 * the person and the desk (still complete, nothing cut through) so the
 * character stays a readable size on phones.
 */
const VIEWBOX = {
  wide: '0 0 1200 500',
  compact: '296 118 668 332',
} as const;

export function CodingAvatar({
  className = '',
  variant = 'wide',
}: {
  className?: string;
  variant?: keyof typeof VIEWBOX;
}) {
  // Unique ids per instance: two copies can be on the page at once (one per
  // breakpoint), and gradient references must not resolve to the hidden copy.
  const uid = useId().replace(/:/g, '');
  const id = (name: string) => `${uid}-${name}`;

  return (
    <svg
      viewBox={VIEWBOX[variant]}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-labelledby={`${id('title')} ${id('desc')}`}
      className={className}
    >
      <title id={id('title')}>Illustration of a developer coding</title>
      <desc id={id('desc')}>
        A woman with braids and glasses, dressed in purple, typing on a laptop at her desk while
        code appears in an editor beside her.
      </desc>
      <style>{styles}</style>

      <defs>
        <linearGradient id={id('cone')} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor={C.glow} stopOpacity=".55" />
          <stop offset="1" stopColor={C.glow} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id('shadow')}>
          <stop offset="0" stopColor="#000" stopOpacity=".5" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Floor */}
      <line x1="40" y1="438" x2="1160" y2="438" stroke={C.floor} strokeWidth="2" />
      <ellipse cx="370" cy="440" rx="80" ry="7" fill={`url(#${id('shadow')})`} />
      <ellipse cx="690" cy="440" rx="240" ry="8" fill={`url(#${id('shadow')})`} />

      {/* ---------- Left: terminal card + chips ---------- */}
      <g className="av-float" style={{ animationDelay: '-2s' }}>
        <rect x="60" y="78" width="214" height="104" rx="12" fill={C.card} stroke={C.cardBorder} />
        <circle cx="80" cy="96" r="4" fill={C.cardBorder} />
        <circle cx="94" cy="96" r="4" fill={C.cardBorder} />
        <circle cx="108" cy="96" r="4" fill={C.cardBorder} />
        <g fontFamily="'JetBrains Mono', ui-monospace, monospace" fontSize="12">
          <text x="78" y="128" fill={C.keyword}>
            $<tspan fill={C.plain}> git push origin main</tspan>
          </text>
          <text x="78" y="150" fill={C.string}>
            ✓<tspan fill={C.muted}> checks passed</tspan>
          </text>
          <text x="78" y="170" fill={C.string}>
            ✓<tspan fill={C.muted}> deployed to production</tspan>
          </text>
        </g>
      </g>
      <g
        className="av-float"
        style={{ animationDelay: '-4s' }}
        fontFamily="'JetBrains Mono', ui-monospace, monospace"
        fontSize="12"
      >
        <rect x="74" y="220" width="104" height="28" rx="14" fill={C.card} stroke={C.cardBorder} />
        <text x="126" y="238" textAnchor="middle" fill={C.plain}>
          TypeScript
        </text>
        <rect x="134" y="260" width="118" height="28" rx="14" fill={C.card} stroke={C.cardBorder} />
        <text x="193" y="278" textAnchor="middle" fill={C.plain}>
          React Native
        </text>
        <rect x="88" y="300" width="80" height="28" rx="14" fill={C.card} stroke={C.cardBorder} />
        <text x="128" y="318" textAnchor="middle" fill={C.plain}>
          Next.js
        </text>
      </g>

      {/* ---------- Chair ---------- */}
      <rect
        x="322"
        y="228"
        width="16"
        height="104"
        rx="8"
        fill={C.chair}
        transform="rotate(-7 330 332)"
      />
      <rect x="364" y="344" width="8" height="72" fill={C.chairDark} />
      <path d="M330 424 L368 414 L406 424" fill="none" stroke={C.chairDark} strokeWidth="6" strokeLinecap="round" />
      <circle cx="330" cy="430" r="6" fill={C.chairDark} />
      <circle cx="406" cy="430" r="6" fill={C.chairDark} />
      <rect x="322" y="332" width="96" height="12" rx="6" fill={C.chair} />

      {/* ---------- Desk ---------- */}
      <rect x="496" y="312" width="10" height="126" fill={C.deskLeg} />
      <rect x="884" y="312" width="10" height="126" fill={C.deskLeg} />
      <rect x="430" y="300" width="480" height="12" rx="4" fill={C.desk} />
      <line x1="434" y1="301" x2="906" y2="301" stroke={C.deskEdge} strokeWidth="2" />

      {/* ---------- Person: legs ---------- */}
      <line x1="368" y1="326" x2="452" y2="330" stroke={C.trousers} strokeWidth="30" strokeLinecap="round" />
      <line x1="452" y1="332" x2="447" y2="424" stroke={C.trousers} strokeWidth="24" strokeLinecap="round" />
      <path d="M434 424 h28 q16 0 16 10 v4 h-44 z" fill={C.shoe} />

      {/* Far arm (behind body) */}
      <polyline
        points="412,226 440,284 520,281"
        fill="none"
        stroke={C.topShade}
        strokeWidth="15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse className="av-hand-far" cx="527" cy="280" rx="9" ry="6" fill={C.skinShade} />

      {/* Torso */}
      <path
        d="M382 218 C388 209 412 205 423 214 C429 240 425 290 415 330 L350 330 C352 290 364 240 382 218 Z"
        fill={C.top}
      />
      <path d="M404 211 L418 211 L411 225 Z" fill={C.skinShade} />

      {/* Neck */}
      <rect x="404" y="190" width="14" height="24" rx="4" fill={C.skinShade} />

      {/* Braids down the back */}
      <path d="M391 176 C385 205 381 228 383 254" fill="none" stroke={C.hair} strokeWidth="7" strokeLinecap="round" />
      <path d="M397 180 C393 208 391 232 393 260" fill="none" stroke={C.hair} strokeWidth="7" strokeLinecap="round" />
      <path d="M391 190 C388 210 386 226 387 244" fill="none" stroke={C.topShade} strokeWidth="1.5" strokeLinecap="round" opacity=".6" />

      {/* Head */}
      <g className="av-head">
        <circle cx="414" cy="168" r="30" fill={C.skin} />
        <path d="M442 162 L450 175 L442 178 Z" fill={C.skin} />
        {/* Hair cap */}
        <path
          d="M384 172 C379 134 412 126 434 139 C442 145 446 151 446 156 C432 149 419 150 409 156 C401 162 399 176 401 192 C392 189 386 182 384 172 Z"
          fill={C.hair}
        />
        <circle cx="391" cy="141" r="13" fill={C.hair} />
        <path d="M388 136 C392 132 398 132 402 136" fill="none" stroke={C.topShade} strokeWidth="1.5" opacity=".7" />
        {/* Earring */}
        <circle cx="405" cy="184" r="2.6" fill={C.glow} />
        {/* Eye + glasses */}
        <ellipse className="av-eye" cx="433" cy="165" rx="2.2" ry="2.4" fill={C.hair} />
        <circle cx="433" cy="165" r="9" fill={C.glow} fillOpacity=".12" stroke={C.glow} strokeWidth="2.4" />
        <line x1="424" y1="163" x2="406" y2="162" stroke={C.glow} strokeWidth="2.2" strokeLinecap="round" />
        {/* Brow and mouth */}
        <path d="M427 151 Q433 148 440 151" fill="none" stroke={C.hair} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M435 185 Q439 187 443 183" fill="none" stroke={C.skinShade} strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Near arm */}
      <line x1="398" y1="226" x2="424" y2="288" stroke={C.topLight} strokeWidth="19" strokeLinecap="round" />
      <line x1="424" y1="288" x2="500" y2="285" stroke={C.topLight} strokeWidth="16" strokeLinecap="round" />
      <ellipse className="av-hand-near" cx="509" cy="284" rx="10" ry="6.5" fill={C.skin} />

      {/* ---------- Laptop ---------- */}
      <polygon points="620,194 620,284 454,186 454,156" fill={`url(#${id('cone')})`} opacity=".08" className="av-screen" />
      <rect x="478" y="291" width="150" height="9" rx="3" fill={C.laptop} />
      <line x1="486" y1="292" x2="620" y2="292" stroke={C.laptopShade} strokeWidth="1.5" />
      <g transform="rotate(14 628 296)">
        <rect x="622" y="178" width="10" height="120" rx="3" fill={C.laptopShade} />
        <rect className="av-screen" x="619" y="183" width="3.5" height="110" rx="1.5" fill={C.glow} />
      </g>

      {/* Phone on stand (mobile work) */}
      <g>
        <path d="M708 300 L718 282 L736 282 L744 300 Z" fill={C.deskEdge} />
        <g transform="rotate(-6 722 270)">
          <rect x="702" y="214" width="40" height="72" rx="7" fill={C.hair} stroke="#4c3d7a" strokeWidth="2" />
          <rect x="707" y="221" width="30" height="58" rx="3" fill={C.trousers} />
          <rect x="711" y="227" width="16" height="4" rx="2" fill={C.glow} opacity=".9" />
          <rect x="711" y="236" width="22" height="14" rx="3" fill={C.top} opacity=".9" />
          <rect x="711" y="254" width="22" height="3" rx="1.5" fill={C.muted} />
          <rect x="711" y="260" width="16" height="3" rx="1.5" fill={C.muted} />
          <rect x="711" y="268" width="22" height="6" rx="3" fill={C.string} opacity=".8" />
        </g>
      </g>

      {/* Mug with steam */}
      <g>
        <path className="av-steam" d="M782 258 q-6 -8 0 -16 q6 -8 0 -16" fill="none" stroke={C.muted} strokeWidth="2.5" strokeLinecap="round" />
        <path className="av-steam" style={{ animationDelay: '1.1s' }} d="M792 258 q-6 -8 0 -16 q6 -8 0 -16" fill="none" stroke={C.muted} strokeWidth="2.5" strokeLinecap="round" />
        <path className="av-steam" style={{ animationDelay: '2.2s' }} d="M802 258 q-6 -8 0 -16 q6 -8 0 -16" fill="none" stroke={C.muted} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M808 276 a9 9 0 0 1 0 16" fill="none" stroke={C.top} strokeWidth="4" />
        <rect x="776" y="266" width="32" height="34" rx="5" fill={C.top} />
        <rect x="776" y="266" width="32" height="6" rx="3" fill={C.topLight} />
      </g>

      {/* Plant */}
      <g>
        <g className="av-sway">
          <path d="M854 272 C840 250 836 232 842 214 C852 232 856 252 854 272 Z" fill="#34d399" opacity=".75" />
          <path d="M856 272 C866 248 878 236 892 232 C886 252 872 266 856 272 Z" fill="#10b981" opacity=".7" />
          <path d="M852 272 C840 262 826 258 814 260 C824 272 838 276 852 272 Z" fill="#34d399" opacity=".6" />
        </g>
        <path d="M836 270 H874 L868 300 H842 Z" fill={C.trousers} />
      </g>

      {/* ---------- Right: code editor ---------- */}
      <g className="av-float">
        <rect x="934" y="54" width="234" height="248" rx="14" fill={C.card} stroke={C.cardBorder} />
        <line x1="934" y1="82" x2="1168" y2="82" stroke={C.cardBorder} />
        <circle cx="954" cy="68" r="4" fill={C.cardBorder} />
        <circle cx="968" cy="68" r="4" fill={C.cardBorder} />
        <circle cx="982" cy="68" r="4" fill={C.cardBorder} />
        <text
          x="1080"
          y="72"
          textAnchor="middle"
          fontFamily="'JetBrains Mono', ui-monospace, monospace"
          fontSize="11"
          fill={C.muted}
        >
          Checkout.tsx
        </text>
        {code.map(([indent, segments], i) => {
          const y = 100 + i * 19;
          let x = 972 + indent * 14;
          return (
            <g key={i}>
              <text
                x="958"
                y={y + 4}
                textAnchor="middle"
                fontFamily="'JetBrains Mono', ui-monospace, monospace"
                fontSize="9"
                fill={C.cardBorder}
              >
                {i + 1}
              </text>
              <g className="av-line" style={{ animationDelay: `${i * 0.55}s` }}>
                {segments.map(([w, color], j) => {
                  const rect = (
                    <rect key={j} x={x} y={y - 3} width={w} height="6" rx="3" fill={color} opacity=".85" />
                  );
                  x += w + 6;
                  return rect;
                })}
              </g>
            </g>
          );
        })}
        <rect className="av-cursor" x="972" y="292" width="7" height="2" fill={C.keyword} />
      </g>

      {/* Test toast */}
      <g className="av-float" style={{ animationDelay: '-3s' }}>
        <rect x="964" y="324" width="190" height="40" rx="10" fill={C.card} stroke={C.cardBorder} />
        <circle cx="986" cy="344" r="9" fill={C.string} fillOpacity=".15" />
        <path d="M981 344 l4 4 l7 -8" fill="none" stroke={C.string} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="1004" y="348" fontFamily="'JetBrains Mono', ui-monospace, monospace" fontSize="12" fill={C.plain}>
          66 tests passed
        </text>
      </g>
    </svg>
  );
}
