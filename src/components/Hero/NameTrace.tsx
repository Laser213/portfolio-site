const lines = [
  { text: 'Andrew', y: 105, maskId: 'one' },
  { text: 'Pochman', y: 222, maskId: 'two' },
]

export default function NameTrace() {
  return (
    <div className="name-wordmark-wrap" data-hero-line>
      <h1 className="visually-hidden">Andrew Pochman</h1>
      <svg
        className="name-wordmark"
        viewBox="0 0 570 238"
        role="img"
        aria-label="Andrew Pochman"
        preserveAspectRatio="xMinYMid meet"
      >
        <defs>
          <linearGradient id="name-tip-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="white" stopOpacity="0" />
            <stop offset="0.28" stopColor="white" stopOpacity="0.08" />
            <stop offset="0.55" stopColor="white" stopOpacity="0.36" />
            <stop offset="0.78" stopColor="white" stopOpacity="1" />
            <stop offset="0.92" stopColor="white" stopOpacity="0.38" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>

          <mask id="name-reveal-one" maskUnits="userSpaceOnUse" x="0" y="0" width="570" height="118">
            <rect className="name-reveal-mask name-reveal-one" width="570" height="118" fill="white" />
          </mask>
          <mask id="name-reveal-two" maskUnits="userSpaceOnUse" x="0" y="112" width="570" height="126">
            <rect className="name-reveal-mask name-reveal-two" y="112" width="570" height="126" fill="white" />
          </mask>

          <mask id="name-tip-one" maskUnits="userSpaceOnUse" x="-130" y="0" width="760" height="118">
            <rect className="name-tip-mask name-tip-one" x="-117" width="150" height="118" fill="url(#name-tip-fade)" />
          </mask>
          <mask id="name-tip-two" maskUnits="userSpaceOnUse" x="-130" y="112" width="760" height="126">
            <rect className="name-tip-mask name-tip-two" x="-117" y="112" width="150" height="126" fill="url(#name-tip-fade)" />
          </mask>
        </defs>

        {lines.map((line) => (
          <g key={line.text}>
            <text
              className="name-wordmark-edge"
              x="5"
              y={line.y}
              mask={`url(#name-reveal-${line.maskId})`}
            >
              {line.text}
            </text>
            <text
              className="name-wordmark-glow name-wordmark-glow-wide"
              x="5"
              y={line.y}
              mask={`url(#name-tip-${line.maskId})`}
            >
              {line.text}
            </text>
            <text
              className="name-wordmark-glow name-wordmark-glow-mid"
              x="5"
              y={line.y}
              mask={`url(#name-tip-${line.maskId})`}
            >
              {line.text}
            </text>
            <text
              className="name-wordmark-trace"
              x="5"
              y={line.y}
              mask={`url(#name-tip-${line.maskId})`}
            >
              {line.text}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
