const POSITIVE_COLOR = '#1CC88A'
const NEGATIVE_COLOR = '#E74A3B'

function ResultRow({ label, value, pill, color }) {
  return (
    <div className="result-row">
      <span className="result-label">{label}</span>
      {pill ? (
        <span className="result-pill" style={{ background: color }}>
          {value}
        </span>
      ) : (
        <span className="result-value" style={{ color }}>
          {value}
        </span>
      )}
    </div>
  )
}

function ResultBreakdownCard({ title, accent, positiveItems, negativeItems }) {
  const match = title.match(/^(.+?)\s*(\(.+\))$/)
  const name = match ? match[1] : title
  const countLabel = match ? match[2] : ''

  return (
    <div className="tile tile--full">
      <div className="tile-card result-card" style={{ borderLeftColor: accent }}>
        <div className="result-card-header">
          {name}
          {countLabel && (
            <span style={{ color: accent }}> {countLabel}</span>
          )}
        </div>
        <div className="result-output-data">
          <div className="result-col positive-col">
            {positiveItems.map((item) => (
              <ResultRow key={item.label} {...item} color={POSITIVE_COLOR} />
            ))}
          </div>
          <div className="result-col negative-col">
            {negativeItems.map((item) => (
              <ResultRow key={item.label} {...item} color={NEGATIVE_COLOR} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResultBreakdownCard
