import { Fragment, useEffect, useState } from 'react'
import { Routes, Route, Link, Outlet, useLocation } from 'react-router-dom'
import './App.css'
import HeaderToolbar from './components/HeaderToolbar'
import Dashboard from './components/Dashboard'
import Footer from './components/Footer'
import ModuleListPage from './components/ModuleListPage'
import DetailPage from './components/DetailPage'
import AdminPanel from './components/AdminPanel'
import DashboardSkeleton from './components/DashboardSkeleton'
import { getModuleConfig, getModulePath } from './data/moduleListConfigs'

const CI = ['Create', 'Import']
const C = ['Create']
const CI_MR = ['Create', 'Import', 'Merge Record']
const NONE = []

const child = (name, actions = NONE) => ({ name, actions })

const SIDEBAR_MODULES = [
  {
    label: 'HR',
    initials: 'HR',
    color: '#6f42c1',
    children: [
      child('Attendance'),
      child('Leave Application', CI),
      child('Holidays', CI),
      child('Travel Expenses', CI),
      child('Payment Details', CI),
      child('User Activities'),
      child('User Attachments', C),
    ],
  },
  {
    label: 'Scheduling',
    initials: 'Sc',
    color: '#17a2b8',
    children: [
      child('Activities', CI),
      child('Recurring Activities'),
      child('Project Tasks', CI),
      child('Tour Planning', C),
      child('Tour Schedules'),
      child('Event Management', C),
      child('Event Members', CI),
      child('Checklists'),
      child('Approval Requests'),
    ],
  },
  {
    label: 'Sales',
    initials: 'Sa',
    color: '#1cc88a',
    children: [
      child('Leads', CI),
      child('Opportunities', CI),
      child('Contacts', CI_MR),
      child('Companies', CI_MR),
      child('Quotations', CI),
      child('Contracts', CI),
      child('Vendors', CI),
    ],
  },
  {
    label: 'Products',
    initials: 'Pr',
    color: '#e67e22',
    children: [child('Products', CI), child('Product Masters', CI)],
  },
  {
    label: 'Support',
    initials: 'Su',
    color: '#e74a3b',
    children: [
      child('Tickets', CI),
      child('Bugs', CI),
      child('RMAs', C),
      child('Project Tasks', CI),
    ],
  },
  {
    label: 'Communication',
    initials: 'Co',
    color: '#4e73df',
    children: [
      child('Messages'),
      child('Emails', ['Compose Email']),
      child('WhatsApps'),
      child('Templates', C),
      child('Campaigns', C),
      child('Call Scripts', C),
      child('Call Check List'),
      child('Call Campaign', C),
      child('Group Notices', C),
      child('Celebrations'),
    ],
  },
  {
    label: 'Analytics',
    initials: 'An',
    color: '#3a5199',
    children: [
      child('Reports', ['Create', 'Power BI Reports']),
      child('Price Books', C),
    ],
  },
]

function Layout() {
  const [openModules, setOpenModules] = useState({})
  const [moduleSearch, setModuleSearch] = useState('')
  const [flyout, setFlyout] = useState(null)
  const location = useLocation()
  const isDashboard = location.pathname === '/'

  const toggleModule = (label) => {
    setOpenModules((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  const showFlyout = (e, actions) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setFlyout({ top: rect.top, left: rect.right, actions })
  }

  const hideFlyout = () => setFlyout(null)

  const searchQuery = moduleSearch.trim().toLowerCase()
  const isSearching = searchQuery.length > 0

  const visibleModules = SIDEBAR_MODULES.filter((module) => {
    if (!isSearching) return true
    const labelMatch = module.label.toLowerCase().includes(searchQuery)
    const childMatch = module.children.some((item) =>
      item.name.toLowerCase().includes(searchQuery)
    )
    return labelMatch || childMatch
  })

  return (
    <div id="app">
      <header className="top-nav-bar">
        <div className="logodiv">
          <a className="header-logo-btn" href="/">
            <img className="img-fluid" src="/crm-logo.svg" alt="" />
          </a>
        </div>
        <div className="global-search">
          <svg className="global-search-icon" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
            <path
              fill="currentColor"
              d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"
            />
          </svg>
          <input type="text" placeholder="Global Search..." />
          <kbd className="global-search-kbd">Ctrl + G</kbd>
        </div>

        <HeaderToolbar />
      </header>

      {isDashboard && (
      <div className="dashboard-subheader">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <a href="/">Dashboard</a>
          </li>
          <li className="breadcrumb-item active">
            <span>My Dashboard</span>
          </li>
        </ol>
        <div className="subheader-actions">
          <button type="button" className="subheader-btn" aria-label="Settings">
            <svg
              viewBox="0 0 24 24"
              width="15"
              height="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </button>
          <button type="button" className="subheader-btn" aria-label="More options">
            <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
              <circle cx="5" cy="12" r="2.4" fill="currentColor" />
              <circle cx="12" cy="12" r="2.4" fill="currentColor" />
              <circle cx="19" cy="12" r="2.4" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>
      )}

      <aside className="sidebar">
        <div className="sidebar-search">
          <span className="sidebar-search-icon">
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"
              />
            </svg>
          </span>
          <input
            type="text"
            className="sidebar-search-input"
            placeholder="Search Module.."
            value={moduleSearch}
            onChange={(e) => setModuleSearch(e.target.value)}
          />
        </div>
        <div className="sidebar-menu">
          <ul className="sidebar-nav">
            {visibleModules.length === 0 && (
              <li className="sidebar-nav-empty">No modules found</li>
            )}
            {visibleModules.map((module) => {
              const childMatch = isSearching
                ? module.children.find((item) =>
                    item.name.toLowerCase().includes(searchQuery)
                  )
                : null
              const isOpen = isSearching
                ? Boolean(childMatch)
                : !!openModules[module.label]
              return (
                <li
                  className={`sidebar-nav-item${isOpen ? ' open' : ''}`}
                  key={module.label}
                >
                  <div
                    className="sidebar-nav-link"
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleModule(module.label)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        toggleModule(module.label)
                      }
                    }}
                    aria-expanded={isOpen}
                  >
                    <span
                      className="sidebar-nav-icon"
                      style={{ backgroundColor: module.color }}
                    >
                      {module.initials}
                    </span>
                    <Link
                      to={getModulePath(module.label, module.children[0].name)}
                      className="sidebar-nav-label"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {module.label}
                    </Link>
                    <svg
                      className={`sidebar-nav-caret${isOpen ? ' open' : ''}`}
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
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </div>
                  <div
                    className={`sidebar-submenu-wrap${isOpen ? ' open' : ''}`}
                  >
                    <ul className="sidebar-submenu">
                      {module.children.map((item) => (
                        <li
                          className="sidebar-submenu-item"
                          key={item.name}
                          onMouseEnter={
                            item.actions.length > 0
                              ? (e) => showFlyout(e, item.actions)
                              : undefined
                          }
                          onMouseLeave={
                            item.actions.length > 0 ? hideFlyout : undefined
                          }
                        >
                          <Link
                            to={getModulePath(module.label, item.name)}
                            className={`sidebar-submenu-link${
                              item === childMatch ? ' match' : ''
                            }`}
                          >
                            {item.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="sidebar-footer">
          <Link to="/" className="sidebar-footer-link">
            <span className="sidebar-footer-icon">
              <i className="fas fa-home" aria-hidden="true" />
            </span>
            <span className="sidebar-footer-label">Home</span>
          </Link>
          <button type="button" className="sidebar-footer-link">
            <span className="sidebar-footer-icon">
              <i className="fa fa-bullhorn" aria-hidden="true" />
            </span>
            <span className="sidebar-footer-label">Group Notices</span>
          </button>
          <Link to="/admin/panel" className="sidebar-footer-link">
            <span className="sidebar-footer-icon">
              <i className="fas fa-cogs" aria-hidden="true" />
            </span>
            <span className="sidebar-footer-label">Admin Panel</span>
          </Link>
        </div>
      </aside>

      {flyout && (
        <div
          className="sidebar-flyout"
          style={{ top: flyout.top, left: flyout.left }}
          onMouseEnter={(e) => e.stopPropagation()}
          onMouseLeave={hideFlyout}
        >
          {flyout.actions.map((action) => (
            <button type="button" className="sidebar-flyout-link" key={action}>
              {action}
            </button>
          ))}
        </div>
      )}

      <Outlet />
      <Footer />
    </div>
  )
}

function App() {
  const [bootPhase, setBootPhase] = useState('skeleton') // 'skeleton' -> 'ready'

  useEffect(() => {
    const timer = setTimeout(() => setBootPhase('ready'), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={bootPhase === 'skeleton' ? <DashboardSkeleton /> : <Dashboard />} />
        <Route path="admin/panel" element={<AdminPanel />} />
        {SIDEBAR_MODULES.map((module) => {
          const siblings = module.children.map((c) => ({
            name: c.name,
            path: getModulePath(module.label, c.name),
          }))
          return module.children.map((item) => {
            const path = getModulePath(module.label, item.name)
            return (
              <Fragment key={path}>
                <Route
                  path={path.slice(1)}
                  element={
                    <ModuleListPage
                      config={getModuleConfig(module.label, item.name)}
                      siblings={siblings}
                      modulePath={path}
                      groupLabel={module.label}
                    />
                  }
                />
                <Route
                  path={`${path.slice(1)}/:recordId`}
                  element={
                    <DetailPage
                      groupLabel={module.label}
                      moduleName={item.name}
                      moduleColor={module.color}
                    />
                  }
                />
              </Fragment>
            )
          })
        })}
      </Route>
    </Routes>
  )
}

export default App
