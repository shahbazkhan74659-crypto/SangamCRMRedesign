import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AgGridReact } from 'ag-grid-react'
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-quartz.css'
import { getModuleConfig } from '../data/moduleListConfigs'
import ListViewSkeleton from './ListViewSkeleton'
import './ModuleListPage.css'

ModuleRegistry.registerModules([AllCommunityModule])

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100]

// No real cross-module relations exist in the mock data, so a selected
// record's "equivalent" row in a sibling module is derived deterministically
// from its own index (lead-7 -> that sibling's 7th row, wrapped to its
// actual row count) rather than picked at random on every click.
function resolveSiblingRecordPath(groupLabel, sibling, selectedRow) {
  if (!selectedRow) return sibling.path
  const match = /-(\d+)$/.exec(String(selectedRow.id))
  const index = match ? Number(match[1]) : 0
  const targetRows = getModuleConfig(groupLabel, sibling.name).rows
  if (targetRows.length === 0) return sibling.path
  const targetId = targetRows[index % targetRows.length].id
  return `${sibling.path}/${targetId}`
}

function formatCurrency(value) {
  const n = Number(value) || 0
  return `₹ ${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function LinkCell({ value, data, context }) {
  return (
    <Link
      to={`${context.modulePath}/${data.id}`}
      className="lv-cell-link"
      onClick={(e) => e.stopPropagation()}
    >
      {value}
    </Link>
  )
}

function CurrencyCell({ value }) {
  return <span>{formatCurrency(value)}</span>
}

function DashCell() {
  return <span className="lv-cell-dash">—</span>
}

function CommentCell({ value, data }) {
  return (
    <div className="lv-comment-cell">
      <div className="lv-comment-text">{value}</div>
      {data.commentsBy && <div className="lv-comment-by">{data.commentsBy}</div>}
    </div>
  )
}

function StarCell({ data, context }) {
  const filled = context.favorites.has(data.id)
  return (
    <button
      type="button"
      className="lv-star-btn"
      aria-label={filled ? 'Remove from favourites' : 'Add to favourites'}
      onClick={(e) => {
        e.stopPropagation()
        context.toggleFavorite(data.id)
      }}
    >
      <span
        className="material-symbols-outlined lv-star-icon"
        style={filled ? { fontVariationSettings: '"FILL" 1, "GRAD" 0, "opsz" 20, "wght" 400', color: '#F4C430' } : undefined}
      >
        star
      </span>
    </button>
  )
}

const STAR_COLUMN = {
  colId: 'star',
  headerName: '',
  pinned: 'left',
  width: 36,
  minWidth: 36,
  maxWidth: 36,
  filter: false,
  sortable: false,
  resizable: false,
  suppressHeaderMenuButton: true,
  cellRenderer: StarCell,
}

function buildColumnDefs(fields) {
  const dataCols = fields.map((f) => {
    const col = {
      field: f.field,
      headerName: f.headerName,
      pinned: f.pinned,
      width: f.width,
      flex: f.flex,
      minWidth: f.minWidth,
    }
    if (f.type === 'link') col.cellRenderer = LinkCell
    if (f.type === 'currency') col.cellRenderer = CurrencyCell
    if (f.type === 'dash') {
      col.cellRenderer = DashCell
      col.filter = false
      col.sortable = false
    }
    if (f.type === 'comment') {
      col.cellRenderer = CommentCell
      col.wrapText = true
      col.autoHeight = true
      col.cellClass = 'lv-wrap-cell'
    }
    if (f.type === 'number') col.type = 'rightAligned'
    return col
  })
  return [STAR_COLUMN, ...dataCols]
}

function ModuleTab({ sibling, active, dropdownMode, open, onToggle, onOpen, onOpenNewTab }) {
  if (!dropdownMode || active) {
    return (
      <Link to={sibling.path} className={`ab-module-tab${active ? ' active' : ''}`}>
        {sibling.name}
        <span className="material-symbols-outlined ab-module-tab-caret">expand_more</span>
      </Link>
    )
  }
  return (
    <div className="ab-module-tab-dropdown">
      <button
        type="button"
        className={`ab-module-tab-dropdown-btn${open ? ' open' : ''}`}
        onClick={onToggle}
      >
        {sibling.name}
        <span className="material-symbols-outlined ab-module-tab-caret">expand_more</span>
      </button>
      {open && (
        <div className="ab-module-tab-menu">
          <button type="button" className="ab-module-tab-menu-item" onClick={onOpen}>
            Open
          </button>
          <button type="button" className="ab-module-tab-menu-item" onClick={onOpenNewTab}>
            Open in New Tab
          </button>
        </div>
      )}
    </div>
  )
}

function ScorecardTab({ tab, active, onClick }) {
  const { palette } = tab
  return (
    <button
      type="button"
      className={`score-tab${active ? ' active' : ''}`}
      style={{
        backgroundColor: palette.bg,
        borderLeftColor: palette.border,
      }}
      onClick={onClick}
    >
      <div className="score-tab__top">
        <span className="score-tab__label" style={{ color: palette.label }}>
          {tab.label}
        </span>
        <span className="score-tab__pct" style={{ color: tab.key === 'all' ? palette.label : '#3A5199' }}>
          {tab.pct.toFixed(2)}%
        </span>
      </div>
      <div className="score-tab__count-row">
        <div className="score-tab__count" style={{ color: tab.key === 'all' ? '#1C1C1C' : '#071B39' }}>
          {tab.count}
        </div>
        <div
          className="score-tab__amount-badge"
          style={{
            color: palette.badgeText,
            backgroundColor: palette.badgeBg,
            borderColor: palette.badgeBorder,
          }}
        >
          ₹ {tab.amount >= 1000 ? `${(tab.amount / 1000).toFixed(2)}K` : tab.amount}
        </div>
      </div>
    </button>
  )
}

export default function ModuleListPage({ config, siblings = [], modulePath, groupLabel }) {
  const { breadcrumbLabel, fields, rows, scorecardTabs } = config
  const location = useLocation()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('all')
  const [favorites, setFavorites] = useState(() => new Set())
  const [gridApi, setGridApi] = useState(null)
  const gridApiRef = useRef(null)
  const [pageInfo, setPageInfo] = useState({ page: 0, totalPages: 1, rowCount: rows.length, pageSize: 10 })
  const [selectedCount, setSelectedCount] = useState(0)
  const [selectedRow, setSelectedRow] = useState(null)
  const [openTabMenu, setOpenTabMenu] = useState(null)
  const tabsRowRef = useRef(null)

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [modulePath])

  const dropdownTabsMode = groupLabel === 'Sales' && selectedCount === 1

  useEffect(() => {
    if (!openTabMenu) return undefined
    const handleOutsideClick = (e) => {
      if (tabsRowRef.current && !tabsRowRef.current.contains(e.target)) {
        setOpenTabMenu(null)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [openTabMenu])

  const onSelectionChanged = useCallback((params) => {
    const rows = params.api.getSelectedRows()
    setSelectedCount(rows.length)
    setSelectedRow(rows.length === 1 ? rows[0] : null)
    setOpenTabMenu(null)
  }, [])

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
    gridApiRef.current?.redrawRows()
  }, [])

  const context = useMemo(
    () => ({ favorites, toggleFavorite, modulePath }),
    [favorites, toggleFavorite, modulePath]
  )

  const columnDefs = useMemo(() => buildColumnDefs(fields), [fields])

  const displayedRows = useMemo(() => {
    if (activeTab === 'all') return rows
    return rows.filter((r) => r.statusKey === activeTab)
  }, [rows, activeTab])

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      filter: true,
      floatingFilter: true,
      resizable: true,
      suppressHeaderMenuButton: true,
    }),
    []
  )

  const onGridReady = useCallback((params) => {
    setGridApi(params.api)
    gridApiRef.current = params.api
  }, [])

  useEffect(() => {
    if (gridApi) gridApi.paginationGoToPage(0)
  }, [activeTab, gridApi])

  const syncPageInfo = useCallback((api) => {
    if (!api) return
    setPageInfo({
      page: api.paginationGetCurrentPage(),
      totalPages: Math.max(api.paginationGetTotalPages(), 1),
      rowCount: api.paginationGetRowCount(),
      pageSize: api.paginationGetPageSize(),
    })
  }, [])

  const onPaginationChanged = useCallback(
    (params) => {
      syncPageInfo(params.api)
    },
    [syncPageInfo]
  )

  const goToPage = (n) => {
    if (!gridApi) return
    gridApi.paginationGoToPage(n)
  }

  const changePageSize = (size) => {
    if (!gridApi) return
    gridApi.setGridOption('paginationPageSize', size)
    syncPageInfo(gridApi)
  }

  const { page, totalPages, rowCount, pageSize } = pageInfo
  const rangeStart = rowCount === 0 ? 0 : page * pageSize + 1
  const rangeEnd = Math.min(rowCount, (page + 1) * pageSize)

  if (loading) {
    return (
      <div className="module-list-page">
        <ListViewSkeleton />
      </div>
    )
  }

  return (
    <div className="module-list-page">
      <div className="ab-two-row-wrapper">
        <div className="ab-breadcrumb-row">
          <a className="bc-link" href="/">
            {breadcrumbLabel}
          </a>
          <span className="bc-sep">➤</span>
          <span className="bc-current">List</span>
        </div>
        {siblings.length > 1 && (
          <div className="ab-module-tabs-row" ref={tabsRowRef}>
            {siblings.map((s) => (
              <ModuleTab
                key={s.path}
                sibling={s}
                active={s.path === location.pathname}
                dropdownMode={dropdownTabsMode}
                open={openTabMenu === s.path}
                onToggle={() => setOpenTabMenu((prev) => (prev === s.path ? null : s.path))}
                onOpen={() => {
                  setOpenTabMenu(null)
                  navigate(resolveSiblingRecordPath(groupLabel, s, selectedRow))
                }}
                onOpenNewTab={() => {
                  setOpenTabMenu(null)
                  window.open(
                    resolveSiblingRecordPath(groupLabel, s, selectedRow),
                    '_blank',
                    'noopener,noreferrer'
                  )
                }}
              />
            ))}
          </div>
        )}
        <div className="actionbar">
          <div className="ab-saved-search-anchor">
            <button type="button" className="view-select">
              Save Search
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                <path fill="currentColor" d="M7 10l5 5 5-5z" />
              </svg>
            </button>
          </div>
          <div className="ab-dynamic-right">
            <div className="ab-right">
              <button type="button" className="ab-icon-only" title="Hide Scorecard">
                <span className="material-symbols-outlined">bar_chart</span>
              </button>
              <button type="button" className="ab-icon-only" title="Import">
                <span className="material-symbols-outlined">input</span>
              </button>
              <button type="button" className="ab-icon-only" title="Layout">
                <span className="material-symbols-outlined">format_line_spacing</span>
              </button>
              <button type="button" className="ab-icon-only" title="Columns">
                <span className="material-symbols-outlined">view_column</span>
              </button>
              <button type="button" className="ab-secondary-btn ab-secondary-btn--with-label" title="Advance Search">
                <span className="material-symbols-outlined">filter_alt</span>
                Advance Search
              </button>
              <button type="button" className="create-btn">
                <span className="material-symbols-outlined">add</span>
                Create
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="scorecard-container">
        <div className="scorecard-bar">
          {scorecardTabs.map((tab) => (
            <ScorecardTab
              key={tab.key}
              tab={tab}
              active={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
            />
          ))}
        </div>
        <div className="scorecard-controls">
          <button type="button" className="scorecard-control-btn settings-btn" title="Settings">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </div>

      <div className="content-area">
        <div className="datatable-region">
          <div className="table-wrapper">
            <div className="ag-theme-quartz ag-lv-grid lv-density--compact lv-wrap">
              <AgGridReact
                theme="legacy"
                rowData={displayedRows}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                getRowId={(p) => String(p.data.id)}
                rowSelection={{ mode: 'multiRow', checkboxes: true, headerCheckbox: true }}
                selectionColumnDef={{ pinned: 'left', width: 40, resizable: false, sortable: false, suppressHeaderMenuButton: true }}
                context={context}
                pagination={true}
                paginationPageSize={10}
                paginationPageSizeSelector={false}
                suppressPaginationPanel={true}
                domLayout="normal"
                onGridReady={onGridReady}
                onPaginationChanged={onPaginationChanged}
                onSelectionChanged={onSelectionChanged}
                animateRows={false}
              />
            </div>
          </div>
          <div className="ag-lv-paginator">
            <div className="ag-lv-paginator-report">
              {rowCount === 0
                ? 'No records'
                : `Showing ${rangeStart}–${rangeEnd} of ${rowCount} records`}
            </div>
            <div className="ag-lv-paginator-right">
              <div className="ag-lv-paginator-rpp">
                <select
                  className="ag-lv-rpp-select"
                  value={pageSize}
                  onChange={(e) => changePageSize(Number(e.target.value))}
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                <span>/ page</span>
              </div>
              <div className="ag-lv-paginator-nav">
                <button
                  type="button"
                  className="ag-lv-pag-btn"
                  disabled={page <= 0}
                  onClick={() => goToPage(0)}
                  aria-label="First page"
                >
                  <span className="material-symbols-outlined">first_page</span>
                </button>
                <button
                  type="button"
                  className="ag-lv-pag-btn"
                  disabled={page <= 0}
                  onClick={() => goToPage(page - 1)}
                  aria-label="Previous page"
                >
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                {Array.from({ length: totalPages }, (_, i) => i).map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`ag-lv-pag-btn ag-lv-pag-btn--page${n === page ? ' active' : ''}`}
                    onClick={() => goToPage(n)}
                  >
                    {n + 1}
                  </button>
                ))}
                <button
                  type="button"
                  className="ag-lv-pag-btn"
                  disabled={page >= totalPages - 1}
                  onClick={() => goToPage(page + 1)}
                  aria-label="Next page"
                >
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
                <button
                  type="button"
                  className="ag-lv-pag-btn"
                  disabled={page >= totalPages - 1}
                  onClick={() => goToPage(totalPages - 1)}
                  aria-label="Last page"
                >
                  <span className="material-symbols-outlined">last_page</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
