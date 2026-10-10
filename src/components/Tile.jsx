function Tile({ title, count, accent, badge, fullWidth, tint }) {
  return (
    <div className={`tile${fullWidth ? ' tile--full' : ''}`}>
      <div
        className={`tile-card${tint ? ' tile-card--tint' : ''}`}
        style={{ borderLeftColor: accent }}
      >
        <div className="tile-card-body">
          <div className="tile-title">{title}</div>
          <div className="tile-count" style={{ color: accent }}>
            {count}
          </div>
        </div>
        {badge && (
          <span className="tile-badge" style={{ background: accent }}>
            {badge}
          </span>
        )}
      </div>
    </div>
  )
}

export default Tile
