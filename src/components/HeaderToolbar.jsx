import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { isHeaderIconVisible } from '../data/headerVisibility'
import './HeaderToolbar.css'

const PROFILE_MENU_ITEMS = [
  { label: 'Profile', icon: 'fa-user' },
  { label: 'Admin', icon: 'fa-cogs', to: '/admin/panel' },
  { label: 'Take Break', icon: 'fa-coffee' },
  { label: 'Enjay Support', icon: 'fa-user' },
  { label: 'General Videos', icon: 'fa-play' },
]

function NewBadge() {
  return <span className="badge-new">NEW</span>
}

function CountBadge({ count }) {
  if (!count) return null
  return <span className="badge-count">{count}</span>
}

function HeaderToolbar({ isDashboard, moduleName }) {
  const show = (icon) => isHeaderIconVisible(icon, { isDashboard, moduleName })
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)

  useEffect(() => {
    if (!profileOpen) return undefined
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [profileOpen])

  return (
    <ul className="header-toolbar">
      {show('callCampaign') && (
        <li className="toolbar-item" title="Active Call Campaign">
          <a className="toolbar-link" href="#">
            <span className="icon-call-campaign-circle">
              <svg
                className="icon-call-campaign-svg"
                viewBox="0 0 24 24"
                width="12"
                height="12"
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
      )}

      {show('usersAvailability') && (
        <li className="toolbar-item" title="Users availability">
          <a className="toolbar-link" href="#">
            <i className="fas fa-users toolbar-icon" />
          </a>
        </li>
      )}

      {show('calendar') && (
        <li className="toolbar-item" title="View Calendar">
          <a className="toolbar-link" href="#">
            <i className="fas fa-calendar-alt icon-calendar toolbar-icon" />
          </a>
        </li>
      )}

      {show('samparkSetu') && (
        <li className="toolbar-item" title="Sampark Setu Connectivity">
          <a className="toolbar-link" href="#">
            <svg
              className="icon-sampark-svg"
              viewBox="0 0 20 20"
              width="20"
              height="20"
              aria-hidden="true"
            >
              <circle cx="10" cy="10" r="10" fill="currentColor" />
              <path
                d="M7.4 0.2C5.8 6 13.8 11.5 12.6 19.8"
                fill="none"
                stroke="#3a5199"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </li>
      )}

      {show('callScript') && (
        <li className="toolbar-item" title="Call Script">
          <a className="toolbar-link" href="#">
            <i className="fas fa-scroll icon-call-script toolbar-icon" />
          </a>
        </li>
      )}

      {show('duplicateRules') && (
        <li className="toolbar-item" title="Find Duplicate Records">
          <a className="toolbar-link" href="#">
            <i className="far fa-file icon-duplicate-file toolbar-icon" />
            <i className="fa fa-search icon-duplicate-search" />
          </a>
        </li>
      )}

      {show('clock') && (
        <li className="toolbar-item toolbar-item--relative toolbar-item--wide" title="Clock In">
          <a className="toolbar-link" href="#">
            <i className="fas fa-clock icon-clock-in toolbar-icon" />
            <NewBadge />
          </a>
        </li>
      )}

      {show('notifications') && (
        <li className="toolbar-item toolbar-item--relative" title="Notifications">
          <a className="toolbar-link" href="#">
            <i className="fas fa-bell toolbar-icon" />
            <CountBadge count={0} />
          </a>
        </li>
      )}

      {show('mentions') && (
        <li className="toolbar-item toolbar-item--relative" title="Mentions">
          <a className="toolbar-link" href="#">
            <i className="fas fa-at toolbar-icon" />
            <NewBadge />
          </a>
        </li>
      )}

      <li className="topbar-divider" aria-hidden="true" />

      <li className="toolbar-item header-profile" ref={profileRef}>
        <a
          className="toolbar-link profile-link"
          href="#"
          onClick={(e) => {
            e.preventDefault()
            setProfileOpen((open) => !open)
          }}
        >
          <span className="profile-avatar">SK</span>
          <span className="profile-name">Shahbaz Khan</span>
          <i className="fas fa-caret-down profile-caret" aria-hidden="true" />
        </a>

        {profileOpen && (
          <div className="profile-dropdown">
            {PROFILE_MENU_ITEMS.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className="profile-dropdown-item"
                  onClick={() => setProfileOpen(false)}
                >
                  <i className={`fas ${item.icon}`} aria-hidden="true" />
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href="#"
                  className="profile-dropdown-item"
                  onClick={(e) => {
                    e.preventDefault()
                    setProfileOpen(false)
                  }}
                >
                  <i className={`fas ${item.icon}`} aria-hidden="true" />
                  {item.label}
                </a>
              )
            )}

            <div className="profile-dropdown-divider" />

            <a
              href="#"
              className="profile-dropdown-item"
              onClick={(e) => {
                e.preventDefault()
                setProfileOpen(false)
              }}
            >
              <i className="fas fa-sign-out-alt" aria-hidden="true" />
              Logout
            </a>

            <div className="profile-dropdown-version">v132.15.4</div>
          </div>
        )}
      </li>
    </ul>
  )
}

export default HeaderToolbar
