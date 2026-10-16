import { Fragment, useState } from 'react'
import { Link } from 'react-router-dom'
import './ScorecardConfig.css'

const STAT_CHIPS = [
  { label: 'Active Modules:', value: 4, dot: '#2563eb' },
  { label: 'Configured Fields:', value: 5, dot: '#10b981' },
]

const GROUPS = [
  {
    module: 'Company',
    fields: [
      { field: 'Account Status', amount: 'Receivable Amount', default: true, deletable: false },
    ],
  },
  {
    module: 'Call',
    fields: [{ field: 'Call Status', amount: null, default: true, deletable: false }],
  },
  {
    module: 'Campaign',
    fields: [{ field: 'Status', amount: null, default: true, deletable: false }],
  },
  {
    module: 'Contact',
    fields: [
      { field: 'Account Relationship', amount: 'Currency Field', default: false, deletable: true },
      { field: 'Hierarchy', amount: null, default: true, deletable: false },
    ],
  },
]

const SortIcon = ({ active }) => (
  <svg
    className={`sc-sort-icon${active ? ' active' : ''}`}
    viewBox="0 0 24 24"
    width="12"
    height="12"
    fill="none"
    stroke="currentColor"
    strokeWidth={active ? 2.5 : 2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {active ? <path d="M5 15l7-7 7 7" /> : <path d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />}
  </svg>
)

function ScorecardConfig() {
  const [collapsed, setCollapsed] = useState(() => new Set())

  const toggleGroup = (module) => {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(module)) {
        next.delete(module)
      } else {
        next.add(module)
      }
      return next
    })
  }

  return (
    <>
      <div className="dashboard-subheader">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/admin/panel">Admin</Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/admin/panel">Features</Link>
          </li>
          <li className="breadcrumb-item active">
            <span>Scorecard</span>
          </li>
        </ol>
        <div className="subheader-actions">
          <button type="button" className="sc-create-btn">
            <i className="fas fa-plus" aria-hidden="true" />
            Create
          </button>
        </div>
      </div>

      <div className="sc-page">
      <div className="sc-fixed-top">
        <div className="sc-header">
          <h1 className="sc-title">Scorecard Configuration</h1>
          <p className="sc-subtitle">Manage and prioritize calculation attributes across modules</p>
        </div>

        <div className="sc-chips">
          {STAT_CHIPS.map((chip) => (
            <div className="sc-chip" key={chip.label}>
              <span className="sc-chip-dot" style={{ background: chip.dot }} />
              <span className="sc-chip-label">{chip.label}</span>
              <span className="sc-chip-value">{chip.value}</span>
            </div>
          ))}
          <div className="sc-hint">
            <i className="fas fa-info-circle" aria-hidden="true" />
            <span>Radio defines default calculated value per module</span>
          </div>
        </div>
      </div>

      <div className="sc-scroll">
      <div className="sc-card">
        <div className="sc-toolbar">
            <div className="sc-toolbar-entries">
              <span>Show</span>
              <div className="sc-select-wrap">
                <select className="sc-select" defaultValue="10">
                  <option value="10">10</option>
                  <option value="25">25</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
                <i className="fas fa-chevron-down sc-select-chevron" aria-hidden="true" />
              </div>
              <span>entries</span>
            </div>
            <div className="sc-toolbar-search">
              <label htmlFor="sc-search">Search:</label>
              <div className="sc-search-wrap">
                <input id="sc-search" type="text" />
                <kbd className="sc-search-kbd">Ctrl F</kbd>
              </div>
            </div>
        </div>

        <div className="sc-table-wrap">
            <table className="sc-table">
              <thead>
                <tr>
                  <th className="sc-col-module">
                    <div className="sc-th">
                      <span>Module</span>
                      <SortIcon />
                    </div>
                  </th>
                  <th className="sc-col-field">
                    <div className="sc-th">
                      <span>Field Name</span>
                      <SortIcon />
                    </div>
                  </th>
                  <th className="sc-col-amount">
                    <div className="sc-th sc-th-active">
                      <span>Amount</span>
                      <SortIcon active />
                    </div>
                  </th>
                  <th className="sc-col-default">
                    <div className="sc-th sc-th-center">
                      <span>Set Default</span>
                      <SortIcon />
                    </div>
                  </th>
                  <th className="sc-col-action">
                    <div className="sc-th sc-th-center">
                      <span>Action</span>
                      <SortIcon />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="sc-table-body">
                {GROUPS.map((group) => {
                  const isCollapsed = collapsed.has(group.module)
                  return (
                    <Fragment key={group.module}>
                      <tr className="sc-group-row">
                        <td colSpan={5}>
                          <button
                            type="button"
                            className="sc-group-toggle"
                            aria-expanded={!isCollapsed}
                            onClick={() => toggleGroup(group.module)}
                          >
                            <i
                              className={`fas fa-chevron-down sc-group-chevron${
                                isCollapsed ? ' collapsed' : ''
                              }`}
                              aria-hidden="true"
                            />
                            <span>{group.module}</span>
                            <span className="sc-group-count">
                              {group.fields.length} field{group.fields.length > 1 ? 's' : ''}
                            </span>
                          </button>
                        </td>
                      </tr>
                      {!isCollapsed &&
                        group.fields.map((row) => (
                          <tr className="sc-row" key={`${group.module}-${row.field}`}>
                            <td className="sc-col-module">{group.module}</td>
                            <td className="sc-col-field">
                              <a className="sc-field-link" href="#">
                                {row.field}
                              </a>
                            </td>
                            <td className="sc-col-amount">
                              {row.amount ? <span className="sc-amount">{row.amount}</span> : <span className="sc-dash">-</span>}
                            </td>
                            <td className="sc-col-default sc-td-center">
                              <input
                                type="radio"
                                className="sc-radio"
                                name={`${group.module.toLowerCase()}_default`}
                                defaultChecked={row.default}
                              />
                            </td>
                            <td className="sc-col-action sc-td-center">
                              {row.deletable ? (
                                <button type="button" className="sc-delete-btn" title="Delete entry">
                                  <i className="fas fa-trash-alt" aria-hidden="true" />
                                </button>
                              ) : (
                                <span className="sc-dash">-</span>
                              )}
                            </td>
                          </tr>
                        ))}
                    </Fragment>
                  )
                })}
              </tbody>
            </table>
        </div>

        <div className="sc-pagination">
          <div className="sc-pagination-info">
            Showing <span>1</span> to <span>10</span> of <span>21</span> entries
          </div>
          <div className="sc-pagination-controls">
            <button type="button" className="sc-page-text" disabled>
              Previous
            </button>
            <button type="button" className="sc-page-num active">
              1
            </button>
            <button type="button" className="sc-page-num">
              2
            </button>
            <button type="button" className="sc-page-num">
              3
            </button>
            <button type="button" className="sc-page-text">
              Next
            </button>
          </div>
        </div>
      </div>
      </div>
      </div>
    </>
  )
}

export default ScorecardConfig
