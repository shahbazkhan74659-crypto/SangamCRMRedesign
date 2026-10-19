import './ScorecardSkeleton.css'

const ROWS = Array.from({ length: 9 }, (_, i) => i)
const CELL_WIDTHS = ['20%', '28%', '22%', '14%', '6%']

function ScorecardSkeleton() {
  return (
    <div className="scp-skel" aria-hidden="true">
      <div className="scp-skel-shell">
        <div className="scp-skel-main">
          <div className="scp-skel-crumbbar">
            <span className="scp-skel-bar scp-skel-bar--crumb" />
            <span className="scp-skel-bar scp-skel-bar--btn" />
          </div>
          <div className="scp-skel-controls">
            <span className="scp-skel-bar scp-skel-bar--select" />
            <span className="scp-skel-bar scp-skel-bar--search" />
          </div>
          <div className="scp-skel-table">
            <div className="scp-skel-row scp-skel-row--head">
              {CELL_WIDTHS.map((w, i) => (
                <span className="scp-skel-bar" style={{ width: w }} key={i} />
              ))}
            </div>
            {ROWS.map((row) => (
              <div className="scp-skel-row" key={row}>
                {CELL_WIDTHS.map((w, i) => (
                  <span className="scp-skel-bar" style={{ width: w }} key={i} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScorecardSkeleton
