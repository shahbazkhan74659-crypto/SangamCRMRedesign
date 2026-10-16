import './DashboardSettingsSkeleton.css'

const COLUMN_ROWS = [3, 3, 2, 2]

function DashboardSettingsSkeleton() {
  return (
    <div className="dss-skel">
      <div className="dss-skel-subheader">
        <span className="dss-skel-bar dss-skel-bar--crumb" />
        <div className="dss-skel-actions">
          <span className="dss-skel-bar dss-skel-bar--btn" />
          <span className="dss-skel-bar dss-skel-bar--btn" />
          <span className="dss-skel-bar dss-skel-bar--btn" />
        </div>
      </div>

      <div className="dss-skel-page">
        <div className="dss-skel-card">
          <div className="dss-skel-header">
            <span className="dss-skel-shimmer dss-skel-bar--title" />
            <span className="dss-skel-shimmer dss-skel-bar--subtitle" />
          </div>

          <div className="dss-skel-grid">
            {COLUMN_ROWS.map((rows, colIdx) => (
              <div className="dss-skel-col" key={colIdx}>
                {Array.from({ length: rows }, (_, rowIdx) => (
                  <div className="dss-skel-row" key={rowIdx}>
                    <span className="dss-skel-box" />
                    <span className="dss-skel-shimmer dss-skel-bar--label" />
                    <span className="dss-skel-box dss-skel-box--gear" />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="dss-skel-footer">
            <span className="dss-skel-shimmer dss-skel-bar--note" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardSettingsSkeleton
