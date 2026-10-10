import './HeaderToolbar.css'

function NewBadge() {
  return <span className="badge-new">NEW</span>
}

function CountBadge({ count }) {
  if (!count) return null
  return <span className="badge-count">{count}</span>
}

function HeaderToolbar() {
  return (
    <ul className="header-toolbar">
      <li className="toolbar-item" title="Active Call Campaign">
        <a className="toolbar-link" href="#">
          <span className="icon-call-campaign-circle">
            <svg
              className="icon-call-campaign-svg"
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </span>
        </a>
      </li>

      <li className="toolbar-item" title="Users availability">
        <a className="toolbar-link" href="#">
          <i className="fas fa-users" />
        </a>
      </li>

      <li className="toolbar-item" title="View Calendar">
        <a className="toolbar-link" href="#">
          <i className="fas fa-calendar-alt icon-calendar" />
        </a>
      </li>

      <li className="toolbar-item" title="Sampark Setu Connectivity">
        <a className="toolbar-link" href="#">
          <i className="fas fa-network-wired icon-sampark" />
          <NewBadge />
        </a>
      </li>

      <li className="toolbar-item toolbar-item--relative" title="Live Call Dashboard">
        <a className="toolbar-link" href="#">
          <i className="fas fa-desktop icon-live-dashboard" />
          <i className="fas fa-phone-alt icon-live-call-phone" />
          <i className="fas fa-circle icon-live-call-dot" />
        </a>
      </li>

      <li className="toolbar-item" title="Call Script">
        <a className="toolbar-link" href="#">
          <i className="fas fa-scroll icon-call-script" />
        </a>
      </li>

      <li className="toolbar-item" title="Find Duplicate Records">
        <a className="toolbar-link" href="#">
          <i className="far fa-file icon-duplicate-file" />
          <i className="fa fa-search icon-duplicate-search" />
        </a>
      </li>

      <li className="toolbar-item toolbar-item--relative" title="Celebration">
        <a className="toolbar-link" href="#">
          <i className="fas fa-birthday-cake" />
          <CountBadge count={0} />
        </a>
      </li>

      <li className="toolbar-item toolbar-item--relative toolbar-item--wide" title="Clock In">
        <a className="toolbar-link" href="#">
          <i className="fas fa-clock icon-clock-in" />
          <NewBadge />
        </a>
      </li>

      <li className="toolbar-item toolbar-item--relative" title="Notifications">
        <a className="toolbar-link" href="#">
          <i className="fas fa-bell" />
          <CountBadge count={4} />
        </a>
      </li>

      <li className="toolbar-item toolbar-item--relative" title="Mentions">
        <a className="toolbar-link" href="#">
          <i className="fas fa-at" />
          <NewBadge />
        </a>
      </li>

      <li className="topbar-divider" aria-hidden="true" />

      <li className="toolbar-item header-profile">
        <a className="toolbar-link profile-link" href="#">
          <span className="profile-avatar">SK</span>
          <span className="profile-name">Shahbaz Khan</span>
          <i className="fas fa-caret-down profile-caret" />
        </a>
      </li>
    </ul>
  )
}

export default HeaderToolbar
