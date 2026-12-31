import '../../styles/botanical-decoration.css'

export function BotanicalBranch({ className = '' }) {
  return (
    <svg
      className={`botanical-corner ${className}`}
      viewBox="0 0 340 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g>
        <path
          d="M -20 380 C 40 320 80 220 50 140 C 40 110 20 80 0 60"
          stroke="#425745"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="botanical-stem"
        />
        <path
          d="M -30 380 C 80 340 160 260 140 180 C 130 140 110 110 90 90"
          stroke="#556c58"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="botanical-stem"
        />

        <g className="botanical-leaf leaf-1">
          <path
            d="M 50 140 C 15 110 -10 120 -30 150 C -10 175 25 170 50 140 Z"
            fill="#394d3c"
          />
        </g>

        <g className="botanical-leaf leaf-2">
          <path
            d="M 50 140 C 75 105 105 115 125 140 C 105 165 70 165 50 140 Z"
            fill="#4a604e"
          />
        </g>

        <g className="botanical-leaf leaf-3">
          <path
            d="M 30 210 C -10 180 -35 195 -50 225 C -25 245 10 240 30 210 Z"
            fill="#2f4233"
          />
        </g>

        <g className="botanical-leaf leaf-4">
          <path
            d="M 30 210 C 65 175 95 185 115 210 C 95 235 60 235 30 210 Z"
            fill="#5a725f"
          />
        </g>

        <g className="botanical-leaf leaf-5">
          <path
            d="M 140 180 C 110 145 85 155 65 185 C 90 205 120 200 140 180 Z"
            fill="#394d3c"
          />
        </g>

        <g className="botanical-leaf leaf-6">
          <path
            d="M 140 180 C 170 145 200 155 220 180 C 200 205 165 205 140 180 Z"
            fill="#4e6452"
          />
        </g>
      </g>
    </svg>
  )
}

export function CornerBotanicalFraming() {
  return (
    <div className="corner-botanical-wrapper" aria-hidden="true">
      <BotanicalBranch className="top-left" />
      <BotanicalBranch className="top-right" />
      <BotanicalBranch className="bottom-left" />
      <BotanicalBranch className="bottom-right" />
    </div>
  )
}

export function BotanicalDecoration({ variant = 'auth' }) {
  return (
    <svg
      className={`botanical-decoration variant-${variant}`}
      viewBox="0 0 340 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g>
        <path
          d="M -20 380 C 40 320 80 220 50 140 C 40 110 20 80 0 60"
          stroke="#425745"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="botanical-stem"
        />
        <path
          d="M -30 380 C 80 340 160 260 140 180 C 130 140 110 110 90 90"
          stroke="#556c58"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="botanical-stem"
        />

        <g className="botanical-leaf leaf-1">
          <path d="M 50 140 C 15 110 -10 120 -30 150 C -10 175 25 170 50 140 Z" fill="#394d3c" />
        </g>
        <g className="botanical-leaf leaf-2">
          <path d="M 50 140 C 75 105 105 115 125 140 C 105 165 70 165 50 140 Z" fill="#4a604e" />
        </g>
        <g className="botanical-leaf leaf-3">
          <path d="M 30 210 C -10 180 -35 195 -50 225 C -25 245 10 240 30 210 Z" fill="#2f4233" />
        </g>
        <g className="botanical-leaf leaf-4">
          <path d="M 30 210 C 65 175 95 185 115 210 C 95 235 60 235 30 210 Z" fill="#5a725f" />
        </g>
        <g className="botanical-leaf leaf-5">
          <path d="M 140 180 C 110 145 85 155 65 185 C 90 205 120 200 140 180 Z" fill="#394d3c" />
        </g>
        <g className="botanical-leaf leaf-6">
          <path d="M 140 180 C 170 145 200 155 220 180 C 200 205 165 205 140 180 Z" fill="#4e6452" />
        </g>
      </g>
    </svg>
  )
}
