function DashboardColumn({ title, dateLabel, children }) {
  return (
    <div className="dashboard-column">
      <div className="dashboard-column-card">
        <div className="dashboard-column-title">{title}</div>
        {dateLabel && (
          <div className="dashboard-date-bar">
            <i className="far fa-calendar-alt dashboard-date-bar-icon" />
            <span className="dashboard-date-bar-text">{dateLabel}</span>
          </div>
        )}
        <div className="dashboard-tile-list">{children}</div>
      </div>
    </div>
  )
}

export default DashboardColumn
