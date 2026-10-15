import { hexToRgba } from '../utils/color'

function ResultCell({ label, value, dot, pill, pillColor }) {
  return (
    <div className="result-cell">
      {dot && (
        <div className="result-cell-label-row">
          <span className="result-cell-dot" style={{ background: dot }} />
          <span className="result-cell-label">{label}</span>
        </div>
      )}
      {!dot && <span className="result-cell-label">{label}</span>}
      {pill ? (
        <span
          className="result-cell-pill"
          style={{
            color: pillColor,
            background: hexToRgba(pillColor, 0.12),
            borderColor: hexToRgba(pillColor, 0.35),
          }}
        >
          {value}
        </span>
      ) : (
        <span className="result-cell-value" style={{ color: dot || pillColor }}>
          {value}
        </span>
      )}
    </div>
  )
}

function ResultBreakdownCard({ title, count, accent, columns, items }) {
  return (
    <div className="tile tile--full">
      <div className="result-card" style={{ borderLeftColor: accent }}>
        <div className="result-card-header">
          <span className="result-card-title">{title}</span>
          <span
            className="result-card-count"
            style={{ color: accent, background: hexToRgba(accent, 0.12), borderColor: hexToRgba(accent, 0.35) }}
          >
            ({count})
          </span>
        </div>
        <div className="result-grid" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
          {items.map((item) => (
            <ResultCell key={item.label} {...item} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ResultBreakdownCard
