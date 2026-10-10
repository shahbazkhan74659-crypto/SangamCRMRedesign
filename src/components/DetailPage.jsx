import { useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getModulePath } from '../data/moduleListConfigs'
import { getDetailConfig } from '../data/detailConfigs'
import './DetailPage.css'

function DetailNotFound({ modulePath, moduleName }) {
  return (
    <div className="dp-page">
      <div className="dp-sticky-header">
        <div className="dp-breadcrumb">
          <Link to={modulePath}>{moduleName}</Link>
          <span className="dp-breadcrumb-sep">➤</span>
          <span className="dp-breadcrumb-current">Details</span>
        </div>
      </div>
      <div className="dp-not-found">
        <span className="material-symbols-outlined dp-not-found-icon">search_off</span>
        <div className="dp-not-found-title">Record not found</div>
        <div className="dp-not-found-desc">
          This {moduleName} record doesn't exist or may have been removed.
        </div>
        <Link to={modulePath} className="dp-not-found-link">
          Back to {moduleName} List
        </Link>
      </div>
    </div>
  )
}

function SummaryCard({ initials, color, title, favorited, onToggleFavorite, fields }) {
  return (
    <div className="dp-summary-card">
      <div className="dp-avatar" style={{ backgroundColor: color }}>
        {initials}
      </div>
      <div className="dp-summary-info">
        <div className="dp-title-row">
          <span className="dp-record-title">{title}</span>
          <button
            type="button"
            className="dp-star-btn"
            aria-label={favorited ? 'Remove from favourites' : 'Add to favourites'}
            onClick={onToggleFavorite}
          >
            <span
              className="material-symbols-outlined"
              style={
                favorited
                  ? { fontVariationSettings: '"FILL" 1, "GRAD" 0, "opsz" 20, "wght" 400', color: '#F4C430' }
                  : undefined
              }
            >
              star
            </span>
          </button>
        </div>
        <button type="button" className="dp-tags-link">
          <span className="material-symbols-outlined dp-tags-icon">sell</span>
          Add / Remove Tags
        </button>
        <div className="dp-summary-fields">
          {fields.map((f) => (
            <div className="dp-summary-field" key={f.label}>
              <span className="dp-summary-field-label">{f.label}</span>
              <span className="dp-summary-field-value">{f.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TabBar({ tabs, activeKey, onChange }) {
  return (
    <div className="dp-tabbar">
      {tabs.map((t) => (
        <button
          key={t.key}
          type="button"
          className={`dp-tab${t.key === activeKey ? ' dp-tab--active' : ''}`}
          onClick={() => onChange(t.key)}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

function FieldGrid({ sections }) {
  return (
    <div className="dp-field-grid">
      {sections.map((section, i) => (
        <div className="dp-field-section" key={section.dividerLabel || i}>
          {section.dividerLabel && <div className="dp-field-divider">{section.dividerLabel}</div>}
          {section.fields.map((f) => (
            <div className="dp-field-row" key={f.label}>
              <span className="dp-field-label">{f.label}</span>
              <span className="dp-field-value">{f.value}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

function DataTableMock({ columns, rows }) {
  return (
    <div className="dp-datatable-wrap">
      <div className="dp-datatable-toolbar">
        <label className="dp-datatable-length">
          Show
          <select defaultValue={10}>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
          entries
        </label>
        <label className="dp-datatable-search">
          Search:
          <input type="search" />
        </label>
      </div>
      <table className="dp-datatable">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td className="dp-datatable-empty" colSpan={columns.length}>
                No data available in table
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={i}>
                {columns.map((c) => (
                  <td key={c}>{row[c] ?? '-'}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div className="dp-datatable-footer">
        <div className="dp-datatable-info">
          {rows.length === 0 ? '0 - 0 of 0 entries' : `1 - ${rows.length} of ${rows.length} entries`}
        </div>
        <div className="dp-datatable-pagination">
          <span className="dp-paginate-button dp-paginate-button--disabled">| First</span>
          <span className="dp-paginate-button dp-paginate-button--disabled">Prev</span>
          <span className="dp-paginate-button dp-paginate-button--disabled">Next</span>
          <span className="dp-paginate-button dp-paginate-button--disabled">Last |</span>
        </div>
      </div>
    </div>
  )
}

function HistoryPanelBody({ subTabs }) {
  const [activeKey, setActiveKey] = useState(subTabs[0].key)
  const activeTab = subTabs.find((t) => t.key === activeKey) || subTabs[0]
  return (
    <div className="dp-history-panel-body">
      <TabBar
        tabs={subTabs.map((t) => ({ key: t.key, label: `${t.label} (${t.rows.length})` }))}
        activeKey={activeKey}
        onChange={setActiveKey}
      />
      <DataTableMock columns={activeTab.columns} rows={activeTab.rows} />
    </div>
  )
}

function SubPanelCard({ cardRef, title, count, links = [], expanded, onToggle, children }) {
  return (
    <div className="dp-subpanel-card" ref={cardRef}>
      <div className="dp-subpanel-header" onClick={onToggle} role="button" tabIndex={0}>
        <span className={`dp-subpanel-chevron${expanded ? ' dp-subpanel-chevron--open' : ''}`}>
          <span className="material-symbols-outlined">chevron_right</span>
        </span>
        <span className="dp-subpanel-title">
          {title} ({count})
        </span>
        {links.length > 0 && (
          <span className="dp-subpanel-links">
            {links.map((label) => (
              <button type="button" className="dp-subpanel-link" key={label} onClick={(e) => e.stopPropagation()}>
                {label}
              </button>
            ))}
          </span>
        )}
      </div>
      {expanded && <div className="dp-subpanel-body">{children}</div>}
    </div>
  )
}

function RelatedModulesRibbon({ accordions, open, onToggleOpen, onJumpTo }) {
  return (
    <>
      <button type="button" className="dp-ribbon-toggle" onClick={onToggleOpen}>
        <span className="dp-ribbon-toggle-label">Related Modules</span>
      </button>
      <div className={`dp-ribbon-panel${open ? ' dp-ribbon-panel--open' : ''}`}>
        <div className="dp-ribbon-panel-title">Related Modules</div>
        <ul className="dp-ribbon-list">
          <li>
            <button type="button" className="dp-ribbon-link" onClick={() => onJumpTo('history')}>
              History Panel
            </button>
          </li>
          {accordions.map((a) => (
            <li key={a.key}>
              <button type="button" className="dp-ribbon-link" onClick={() => onJumpTo(a.key)}>
                {a.label} ({a.count})
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default function DetailPage({ groupLabel, moduleName, moduleColor }) {
  const { recordId } = useParams()
  const modulePath = getModulePath(groupLabel, moduleName)
  const detail = useMemo(
    () => getDetailConfig(groupLabel, moduleName, recordId),
    [groupLabel, moduleName, recordId]
  )

  const [activeRecordTab, setActiveRecordTab] = useState(detail?.tabs[0]?.key)
  const [favorited, setFavorited] = useState(false)
  const [expandedAccordions, setExpandedAccordions] = useState(() => new Set(['history']))
  const [ribbonOpen, setRibbonOpen] = useState(false)
  const accordionRefs = useRef({})

  if (!detail) {
    return <DetailNotFound modulePath={modulePath} moduleName={moduleName} />
  }

  const activeTab = detail.tabs.find((t) => t.key === activeRecordTab) || detail.tabs[0]

  const toggleAccordion = (key) => {
    setExpandedAccordions((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const jumpToAccordion = (key) => {
    setExpandedAccordions((prev) => new Set(prev).add(key))
    setRibbonOpen(false)
    accordionRefs.current[key]?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const historyCount = detail.historyPanel.subTabs.reduce((sum, t) => sum + t.rows.length, 0)

  return (
    <div className="dp-page">
      <div className="dp-sticky-header">
        <div className="dp-breadcrumb">
          <Link to={modulePath}>{detail.breadcrumbLabel}</Link>
          <span className="dp-breadcrumb-sep">➤</span>
          <span className="dp-breadcrumb-current">Details</span>
        </div>
        <div className="dp-header-actions">
          {detail.checkInEnabled && (
            <button type="button" className="dp-btn dp-btn--checkin">
              <span className="material-symbols-outlined dp-btn-icon">location_on</span>
              Check In
            </button>
          )}
          {detail.isLeads && (
            <button type="button" className="dp-btn dp-btn--convert">
              Convert
            </button>
          )}
          <button type="button" className="dp-btn dp-btn--edit">
            Edit
          </button>
          <button type="button" className="dp-btn dp-btn--more" aria-label="More options">
            …
          </button>
        </div>
      </div>

      <SummaryCard
        initials={detail.initials}
        color={moduleColor}
        title={detail.recordTitle}
        favorited={favorited}
        onToggleFavorite={() => setFavorited((v) => !v)}
        fields={detail.summaryFields}
      />

      <div className="dp-body">
        <TabBar tabs={detail.tabs} activeKey={activeRecordTab} onChange={setActiveRecordTab} />
        <FieldGrid sections={activeTab.sections} />

        <div className="dp-subpanel-list">
          <SubPanelCard
            cardRef={(el) => (accordionRefs.current.history = el)}
            title="History Panel"
            count={historyCount}
            expanded={expandedAccordions.has('history')}
            onToggle={() => toggleAccordion('history')}
          >
            <HistoryPanelBody subTabs={detail.historyPanel.subTabs} />
          </SubPanelCard>

          {detail.accordions.map((a) => (
            <SubPanelCard
              key={a.key}
              cardRef={(el) => (accordionRefs.current[a.key] = el)}
              title={a.label}
              count={a.count}
              links={a.links}
              expanded={expandedAccordions.has(a.key)}
              onToggle={() => toggleAccordion(a.key)}
            >
              <div className="dp-subpanel-empty">No records found.</div>
            </SubPanelCard>
          ))}
        </div>
      </div>

      <RelatedModulesRibbon
        accordions={detail.accordions}
        open={ribbonOpen}
        onToggleOpen={() => setRibbonOpen((v) => !v)}
        onJumpTo={jumpToAccordion}
      />
    </div>
  )
}
