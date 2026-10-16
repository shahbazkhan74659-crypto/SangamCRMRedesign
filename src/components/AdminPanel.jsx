import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ADMIN_PANEL_GROUPS, ADMIN_PANEL_TINTS } from '../data/adminPanelConfig'
import AdminPanelSkeleton from './AdminPanelSkeleton'
import './AdminPanel.css'

const SECTION_LINKS = {
  Scorecard: '/admin/scorecard',
}

function filterGroup(group, query) {
  if (!query) return group
  if (group.label.toLowerCase().includes(query)) return group
  const sections = group.sections.filter(
    (section) =>
      section.title.toLowerCase().includes(query) ||
      section.bullets.some((bullet) => bullet.toLowerCase().includes(query))
  )
  return sections.length ? { ...group, sections } : null
}

function AdminPanel() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [navOpen, setNavOpen] = useState(false)
  const [pendingScrollTo, setPendingScrollTo] = useState(null)

  const groupRefs = useRef({})
  const scrollRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const visibleGroups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ADMIN_PANEL_GROUPS.map((group) => filterGroup(group, q)).filter(Boolean)
  }, [query])

  useEffect(() => {
    if (!pendingScrollTo) return
    const target = groupRefs.current[pendingScrollTo]
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setPendingScrollTo(null)
    }
  }, [pendingScrollTo, visibleGroups])

  const jumpToCategory = (label) => {
    setNavOpen(false)
    if (query.trim()) {
      setQuery('')
    }
    setPendingScrollTo(label)
  }

  if (loading) {
    return <AdminPanelSkeleton />
  }

  return (
    <div className="admin-panel-page">
      <div className="ap-subheader">
        <div className="ap-subheader-left">
          <span className="ap-title-dot" />
          <span className="ap-title">Admin Panel</span>
          <span className="ap-title-sep">|</span>
          <span className="ap-subtitle">System Configuration &amp; Preferences</span>
        </div>
        <div className="ap-search">
          <svg className="ap-search-icon" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
            <path
              fill="currentColor"
              d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search settings..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="ap-search-kbd">Ctrl F</kbd>
        </div>
      </div>

      <button
        type="button"
        className={`ap-nav-toggle${navOpen ? ' active' : ''}`}
        onClick={() => setNavOpen((open) => !open)}
      >
        <i className="fas fa-list-ul" aria-hidden="true" />
        <span>Categories</span>
      </button>

      <div className={`ap-nav-panel${navOpen ? ' active' : ''}`}>
        <div className="ap-nav-header">Categories</div>
        <ul className="ap-nav-list">
          {ADMIN_PANEL_GROUPS.map((group) => (
            <li className="ap-nav-item" key={group.label}>
              <button type="button" className="ap-nav-link" onClick={() => jumpToCategory(group.label)}>
                <i className={`fas ${group.icon}`} aria-hidden="true" />
                {group.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="ap-scroll" ref={scrollRef}>
        <div className="ap-grid">
          {visibleGroups.map((group) => (
            <div
              className="ap-col"
              key={group.label}
              ref={(el) => {
                groupRefs.current[group.label] = el
              }}
            >
              <div className="ap-group-heading">
                <span
                  className="ap-group-icon"
                  style={{
                    background: ADMIN_PANEL_TINTS[group.tint].bg,
                    borderColor: ADMIN_PANEL_TINTS[group.tint].border,
                    color: ADMIN_PANEL_TINTS[group.tint].icon,
                  }}
                >
                  <i className={`fas ${group.icon}`} aria-hidden="true" />
                </span>
                <span>{group.label}</span>
              </div>
              <ul className="ap-sections">
                {group.sections.map((section) => (
                  <li className="ap-section" key={section.title}>
                    {SECTION_LINKS[section.title] ? (
                      <Link to={SECTION_LINKS[section.title]} className="ap-section-title">
                        {section.title}
                        <i className="fas fa-chevron-right ap-section-chevron" aria-hidden="true" />
                      </Link>
                    ) : (
                      <button type="button" className="ap-section-title">
                        {section.title}
                        <i className="fas fa-chevron-right ap-section-chevron" aria-hidden="true" />
                      </button>
                    )}
                    <ul className="ap-bullets">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {visibleGroups.length === 0 && (
            <div className="ap-empty">No settings match &ldquo;{query}&rdquo;.</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminPanel
