import { hexToRgba } from '../utils/color'

function Badge({ accent, badge }) {
  if (!badge) return null
  return (
    <span
      className="tile-badge-pill"
      style={{
        color: accent,
        background: hexToRgba(accent, 0.12),
        borderColor: hexToRgba(accent, 0.35),
      }}
    >
      {badge}
    </span>
  )
}

function Tile({ title, count, accent, badge, fullWidth, tint }) {
  if (tint) {
    return (
      <div className="tile tile--full">
        <div className="tile-banner" style={{ borderColor: hexToRgba(accent, 0.35) }}>
          <div className="tile-banner-top">
            <span className="tile-banner-label">
              <i className="fas fa-exclamation-triangle tile-banner-icon" style={{ color: accent }} />
              {title}
            </span>
            <Badge accent={accent} badge={badge} />
          </div>
          <div className="tile-banner-count" style={{ color: accent }}>
            {count}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`tile${fullWidth ? ' tile--full' : ''}`}>
      <div className="tile-card" style={{ borderLeftColor: accent }}>
        {badge && (
          <div className="tile-badge-corner">
            <Badge accent={accent} badge={badge} />
          </div>
        )}
        <div className="tile-title">{title}</div>
        <div className="tile-count" style={{ color: accent }}>
          {count}
        </div>
      </div>
    </div>
  )
}

export default Tile
