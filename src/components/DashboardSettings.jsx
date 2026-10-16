import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import DashboardSettingsSkeleton from './DashboardSettingsSkeleton'
import GroupSettingModal from './GroupSettingModal'
import './DashboardSettings.css'

const COLUMNS = [
  [
    { key: 'projects', label: 'Projects', gear: true },
    { key: 'activities', label: 'Activities', gear: true },
    { key: 'enquiries', label: 'Enquiries', gear: true },
  ],
  [
    { key: 'opportunities', label: 'Opportunities', gear: true },
    { key: 'attendances', label: 'Attendances', gear: true },
    { key: 'companies', label: 'Companies', gear: true },
  ],
  [
    { key: 'tickets', label: 'Tickets', gear: true },
    { key: 'messages', label: 'Messages', gear: false },
  ],
  [
    { key: 'bugs', label: 'Bugs', gear: true },
    { key: 'contacts', label: 'Contacts', gear: true },
  ],
]

const ALL_KEYS = COLUMNS.flat().map((item) => item.key)

function DashboardSettings() {
  const [loading, setLoading] = useState(true)
  const [checked, setChecked] = useState(() =>
    Object.fromEntries(ALL_KEYS.map((key) => [key, true]))
  )
  const [saveState, setSaveState] = useState('idle') // idle | saving | saved
  const [activeGearModule, setActiveGearModule] = useState(null)
  const saveTimers = useRef([])
  const navigate = useNavigate()

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => () => saveTimers.current.forEach(clearTimeout), [])

  const toggle = (key) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const handleReset = () => {
    window.location.reload()
  }

  const handleSave = () => {
    saveTimers.current.forEach(clearTimeout)
    setSaveState('saving')
    saveTimers.current = [
      setTimeout(() => {
        setSaveState('saved')
        setTimeout(() => navigate('/'), 1000)
      }, 400),
    ]
  }

  const handleCancel = () => {
    navigate('/')
  }

  if (loading) {
    return <DashboardSettingsSkeleton />
  }

  return (
    <>
      <div className="dashboard-subheader">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Dashboard</Link>
          </li>
          <li className="breadcrumb-item active">
            <span>Setting</span>
          </li>
        </ol>
        <div className="subheader-actions">
          <button type="button" className="ds-btn ds-btn-reset" onClick={handleReset}>
            Reset
          </button>
          <button
            type="button"
            className="ds-btn ds-btn-save"
            onClick={handleSave}
            disabled={saveState === 'saving'}
          >
            {saveState === 'saving' && <i className="fas fa-spinner fa-spin" aria-hidden="true" />}
            {saveState === 'saved' && <i className="fas fa-check" aria-hidden="true" />}
            {saveState === 'idle' && <i className="fas fa-check" aria-hidden="true" />}
            {saveState === 'saving' ? 'Saving...' : saveState === 'saved' ? 'Saved!' : 'Save'}
          </button>
          <button type="button" className="ds-btn ds-btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>

      <div className="ds-page">
      <div className="ds-card">
        <div className="ds-card-header">
          <h1 className="ds-title">Dashboard Widget Visibility &amp; Preferences</h1>
          <p className="ds-subtitle">
            Select the active modules to display on your primary CRM dashboard view, and
            configure widget criteria with the settings gear.
          </p>
        </div>

        <div className="ds-grid">
          {COLUMNS.map((column, i) => (
            <div className="ds-column" key={i}>
              {column.map((item) => (
                <div className="ds-row" key={item.key}>
                  <label className="ds-row-label">
                    <input
                      type="checkbox"
                      className="ds-checkbox"
                      checked={checked[item.key]}
                      onChange={() => toggle(item.key)}
                    />
                    <span className="ds-row-text">{item.label}</span>
                  </label>
                  {item.gear ? (
                    <button
                      type="button"
                      className="ds-row-gear"
                      title={`Configure ${item.label} Widget`}
                      onClick={() => setActiveGearModule(item)}
                    >
                      <i className="fas fa-cog" aria-hidden="true" />
                    </button>
                  ) : (
                    <span className="ds-row-gear-spacer" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="ds-footer">
          <div className="ds-footer-note">
            <i className="fas fa-info-circle" aria-hidden="true" />
            <span>Unchecking any module will remove its dedicated card from the dashboard overview for your role.</span>
          </div>
        </div>
      </div>
      </div>
      <GroupSettingModal
        isOpen={!!activeGearModule}
        onClose={() => setActiveGearModule(null)}
        activeModule={activeGearModule}
      />
    </>
  )
}

export default DashboardSettings
