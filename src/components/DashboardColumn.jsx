function DashboardColumn({ title, icon, status, dateLabel, children }) {
  return (
    <div className="dashboard-column">
      <div className="dashboard-column-card">
        <div className="dashboard-column-header">
          <div className="dashboard-column-header-left">
            <span className="dashboard-column-icon">
              <i className={`fas ${icon}`} />
            </span>
            <span className="dashboard-column-title">{title}</span>
          </div>
          {status && (
            <span className="dashboard-column-status">
              {status.dot ? (
                <span className="dashboard-column-status-dot" />
              ) : (
                <i className={`fas ${status.icon} dashboard-column-status-icon`} />
              )}
              {status.label}
            </span>
          )}
        </div>

        <div className="dashboard-column-body">
          {dateLabel && (
            <button type="button" className="dashboard-date-bar">
              <span className="dashboard-date-bar-left">
                <span className="dashboard-date-bar-icon">
                  <i className="far fa-calendar-alt" />
                </span>
                <span className="dashboard-date-bar-text">{dateLabel}</span>
              </span>
              <i className="fas fa-chevron-down dashboard-date-bar-chevron" />
            </button>
          )}
          <div className="dashboard-tile-list">{children}</div>
        </div>
      </div>
    </div>
  )
}

export default DashboardColumn
