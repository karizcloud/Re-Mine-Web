import { useState } from 'react'
import '../../styles/material-landscape.css'

export function MaterialLandscape() {
  const [hoveredTile, setHoveredTile] = useState(null)

  return (
    <div className="material-landscape-grid" aria-label="Material landscape interactive composition profile">
      {/* 1. COPPER — Tall Left Tile */}
      <div
        className={`landscape-tile tile-copper ${hoveredTile === 'copper' ? 'is-hovered' : hoveredTile ? 'is-dimmed' : ''}`}
        onMouseEnter={() => setHoveredTile('copper')}
        onMouseLeave={() => setHoveredTile(null)}
        role="region"
        aria-label="Copper material usage visualization"
      >
        <div className="tile-header">
          <h3>Copper</h3>
        </div>
        <div className="tile-visualization">
          <svg viewBox="0 0 160 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="copper-svg">
            <path d="M 30 20 V 100 L 55 125 V 220 L 80 245 V 270" stroke="#d47942" strokeWidth="2" strokeLinecap="round" opacity="0.6" className="copper-path" />
            <path d="M 80 10 V 80 L 110 110 V 190 L 135 215 V 260" stroke="#d47942" strokeWidth="2" strokeLinecap="round" opacity="0.6" className="copper-path" />
            <path d="M 130 30 V 70 L 100 100 V 160 L 60 200 V 270" stroke="#d47942" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" className="copper-path" />
            <path d="M 55 60 V 90 L 80 115 V 170" stroke="#d47942" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" className="copper-path" />

            <circle cx="30" cy="20" r="3" fill="#ffb88c" />
            <circle cx="80" cy="10" r="3" fill="#ffb88c" />
            <circle cx="130" cy="30" r="3" fill="#ffb88c" />
            <circle cx="80" cy="245" r="3.5" fill="#ffca99" />
            <circle cx="135" cy="215" r="3.5" fill="#ffca99" />
            <circle cx="55" cy="125" r="3" fill="#ffca99" />

            <circle cx="0" cy="0" r="4" fill="#ffffff" className="copper-pulse pulse-1">
              <animateMotion path="M 30 20 V 100 L 55 125 V 220 L 80 245 V 270" dur="3.8s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="0" r="3.5" fill="#ffd9c2" className="copper-pulse pulse-2">
              <animateMotion path="M 80 10 V 80 L 110 110 V 190 L 135 215 V 260" dur="4.6s" repeatCount="indefinite" begin="1.2s" />
            </circle>
            <circle cx="0" cy="0" r="3" fill="#ffea9f" className="copper-pulse pulse-3">
              <animateMotion path="M 130 30 V 70 L 100 100 V 160 L 60 200 V 270" dur="5.2s" repeatCount="indefinite" begin="0.6s" />
            </circle>
          </svg>
        </div>
        <div className="tile-footer">
          <p>Wiring · PCB traces<br />Connectors</p>
        </div>
      </div>

      {/* 2. ALUMINIUM — Top Middle Tile */}
      <div
        className={`landscape-tile tile-aluminium ${hoveredTile === 'aluminium' ? 'is-hovered' : hoveredTile ? 'is-dimmed' : ''}`}
        onMouseEnter={() => setHoveredTile('aluminium')}
        onMouseLeave={() => setHoveredTile(null)}
        role="region"
        aria-label="Aluminium material usage visualization"
      >
        <div className="tile-header">
          <h3>Aluminium</h3>
        </div>
        <div className="tile-visualization">
          <div className="metallic-sweep" />
          <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="aluminium-svg">
            <rect x="30" y="15" width="80" height="110" rx="10" stroke="#d5dbda" strokeWidth="1.8" opacity="0.65" className="frame-line" />
            <rect x="36" y="24" width="68" height="74" rx="4" stroke="#c0c7c6" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" className="frame-inner" />
            <rect x="42" y="70" width="56" height="24" rx="2" stroke="#b0b8b7" strokeWidth="1" opacity="0.45" />
            <circle cx="50" cy="34" r="5" stroke="#e0e5e4" strokeWidth="1.2" opacity="0.7" />
            <circle cx="64" cy="34" r="3" fill="#d5dbda" opacity="0.6" />
          </svg>
        </div>
        <div className="tile-footer">
          <p>Frame · Structural<br />components</p>
        </div>
      </div>

      {/* 3. GOLD — Top Right Tile */}
      <div
        className={`landscape-tile tile-gold ${hoveredTile === 'gold' ? 'is-hovered' : hoveredTile ? 'is-dimmed' : ''}`}
        onMouseEnter={() => setHoveredTile('gold')}
        onMouseLeave={() => setHoveredTile(null)}
        role="region"
        aria-label="Gold material usage visualization"
      >
        <div className="tile-header">
          <h3>Gold</h3>
        </div>
        <div className="tile-visualization">
          <div className="gold-shimmer" />
          <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="gold-svg">
            <line x1="70" y1="45" x2="35" y2="75" stroke="#e8c468" strokeWidth="1.2" opacity="0.5" />
            <line x1="70" y1="45" x2="105" y2="70" stroke="#e8c468" strokeWidth="1.2" opacity="0.5" />
            <line x1="70" y1="45" x2="70" y2="95" stroke="#e8c468" strokeWidth="1.5" opacity="0.6" />
            <line x1="35" y1="75" x2="50" y2="110" stroke="#e8c468" strokeWidth="1" opacity="0.45" />
            <line x1="105" y1="70" x2="90" y2="110" stroke="#e8c468" strokeWidth="1" opacity="0.45" />
            <line x1="35" y1="75" x2="105" y2="70" stroke="#e8c468" strokeWidth="1" strokeDasharray="2 2" opacity="0.35" />

            <circle cx="70" cy="45" r="6" fill="#ffd97d" className="gold-node node-main" />
            <circle cx="35" cy="75" r="4.5" fill="#fcd067" className="gold-node node-sub" />
            <circle cx="105" cy="70" r="4.5" fill="#fcd067" className="gold-node node-sub" />
            <circle cx="70" cy="95" r="5" fill="#ffe094" className="gold-node node-sub" />
            <circle cx="50" cy="110" r="3.5" fill="#fcd067" className="gold-node node-mini" />
            <circle cx="90" cy="110" r="3.5" fill="#fcd067" className="gold-node node-mini" />

            <circle cx="70" cy="45" r="10" stroke="#ffe7a3" strokeWidth="1" fill="none" className="gold-ring" />
          </svg>
        </div>
        <div className="tile-footer">
          <p>Connectors ·<br />PCB contacts</p>
        </div>
      </div>

      {/* 4. SILVER — Bottom Middle Tile */}
      <div
        className={`landscape-tile tile-silver ${hoveredTile === 'silver' ? 'is-hovered' : hoveredTile ? 'is-dimmed' : ''}`}
        onMouseEnter={() => setHoveredTile('silver')}
        onMouseLeave={() => setHoveredTile(null)}
        role="region"
        aria-label="Silver material usage visualization"
      >
        <div className="tile-header">
          <h3>Silver</h3>
        </div>
        <div className="tile-visualization">
          <div className="silver-sweep" />
          <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="silver-svg">
            <path d="M 20 40 H 60 L 80 60 H 120" stroke="#d0d7d6" strokeWidth="1.2" opacity="0.5" />
            <path d="M 30 80 H 70 L 90 100 H 110" stroke="#d0d7d6" strokeWidth="1.2" opacity="0.5" />
            <path d="M 60 20 V 60 L 40 80 V 120" stroke="#b8c2c0" strokeWidth="1" opacity="0.4" />
            <path d="M 90 30 V 70 L 110 90 V 115" stroke="#b8c2c0" strokeWidth="1" opacity="0.4" />

            <rect x="56" y="56" width="8" height="8" rx="1.5" fill="#eef2f1" opacity="0.75" />
            <rect x="86" y="96" width="8" height="8" rx="1.5" fill="#eef2f1" opacity="0.75" />
            <circle cx="30" cy="80" r="3" fill="#ffffff" opacity="0.8" />
            <circle cx="110" cy="90" r="3" fill="#ffffff" opacity="0.8" />
          </svg>
        </div>
        <div className="tile-footer">
          <p>Electronic contacts ·<br />Circuit components</p>
        </div>
      </div>

      {/* 5. RARE EARTH ELEMENTS — Bottom Right Tile */}
      <div
        className={`landscape-tile tile-earth ${hoveredTile === 'earth' ? 'is-hovered' : hoveredTile ? 'is-dimmed' : ''}`}
        onMouseEnter={() => setHoveredTile('earth')}
        onMouseLeave={() => setHoveredTile(null)}
        role="region"
        aria-label="Rare earth elements material usage visualization"
      >
        <div className="tile-header">
          <h3>Rare earth elements</h3>
        </div>
        <div className="tile-visualization">
          <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="earth-svg">
            <path d="M 70 55 C 30 20 20 80 70 85" stroke="#4ade80" strokeWidth="1" strokeDasharray="3 2" opacity="0.4" className="field-line" />
            <path d="M 70 55 C 110 20 120 80 70 85" stroke="#4ade80" strokeWidth="1" strokeDasharray="3 2" opacity="0.4" className="field-line" />
            <path d="M 70 50 C 10 10 0 100 70 95" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" className="field-line" />
            <path d="M 70 50 C 130 10 140 100 70 95" stroke="#34d399" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" className="field-line" />

            <circle cx="70" cy="56" r="10" fill="#1b4d37" stroke="#4ade80" strokeWidth="1" />
            <text x="70" y="53" textAnchor="middle" fill="#86efac" fontSize="9" fontWeight="600" fontFamily="sans-serif">N</text>
            <circle cx="70" cy="84" r="10" fill="#1b4d37" stroke="#34d399" strokeWidth="1" />
            <text x="70" y="88" textAnchor="middle" fill="#a7f3d0" fontSize="9" fontWeight="600" fontFamily="sans-serif">S</text>

            <circle cx="0" cy="0" r="2.5" fill="#86efac" className="earth-particle">
              <animateMotion path="M 70 55 C 30 20 20 80 70 85" dur="4.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="0" cy="0" r="2.5" fill="#6ee7b7" className="earth-particle">
              <animateMotion path="M 70 55 C 110 20 120 80 70 85" dur="5.0s" repeatCount="indefinite" begin="1s" />
            </circle>
            <circle cx="0" cy="0" r="2" fill="#a7f3d0" className="earth-particle">
              <animateMotion path="M 70 50 C 10 10 0 100 70 95" dur="6.5s" repeatCount="indefinite" begin="0.5s" />
            </circle>
            <circle cx="0" cy="0" r="2" fill="#a7f3d0" className="earth-particle">
              <animateMotion path="M 70 50 C 130 10 140 100 70 95" dur="7.2s" repeatCount="indefinite" begin="1.8s" />
            </circle>
          </svg>
        </div>
        <div className="tile-footer">
          <p>Magnets · Speaker<br />components</p>
        </div>
      </div>
    </div>
  )
}
