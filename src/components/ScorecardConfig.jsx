import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ScorecardSkeleton from './ScorecardSkeleton'
import { initScorecard } from './scorecardEngine'
import './ScorecardConfig.css'

function ScorecardConfig() {
  const [loading, setLoading] = useState(true)
  const rootRef = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  // The controller owns the table/dialog DOM below, so bind it once per mounted
  // element (StrictMode re-runs effects against the same DOM).
  useEffect(() => {
    const root = rootRef.current
    if (!root || root.dataset.scInit) return
    root.dataset.scInit = '1'
    return initScorecard(root)
  }, [loading])

  if (loading) return <ScorecardSkeleton />

  return (
    <div className="scorecard-page" ref={rootRef}>
      <div className="crumbbar">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/admin/panel">Admin</Link>
          <span className="sep">▶</span>
          <a href="#">Features</a>
          <span className="sep">▶</span>
          <span className="here">Scorecard</span>
        </nav>
        <button className="btn-create" id="btnCreate" type="button">
          Create
        </button>
      </div>

      <section className="content">
        <div className="controls">
          <label>
            Show
            <select id="len" aria-label="Entries per page" defaultValue="10">
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>
            entries
          </label>
          <label>
            Search: <input id="q" type="search" aria-label="Search scorecards" />
          </label>
        </div>

        <div className="tablewrap">
          <table id="sc">
            <thead>
              <tr>
                <th className="sortable on" data-k="mod" aria-sort="ascending">
                  Module<span className="arr">▲</span>
                </th>
                <th className="sortable" data-k="field">
                  Field Name<span className="arr">▲▼</span>
                </th>
                <th className="sortable" data-k="amt">
                  Amount Field<span className="arr">▲▼</span>
                </th>
                <th className="sortable" data-k="def">
                  Default<span className="arr">▲▼</span>
                </th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody id="rows"></tbody>
          </table>
        </div>

        <div className="foot">
          <div id="info"></div>
          <div className="pager" id="pager"></div>
        </div>
      </section>

      <div className="toast" id="toast" role="status" aria-live="polite">
        <span id="toastMsg"></span>
        <button id="undo">Undo</button>
      </div>

      <dialog id="scDialog" aria-labelledby="dlgTitle">
        <form id="dlgForm" method="dialog" noValidate>
          <div className="dlg-head">
            <div>
              <h2 id="dlgTitle">Create scorecard</h2>
              <p id="dlgSub"></p>
            </div>
            <button type="button" className="dlg-x" id="dlgX" aria-label="Close">
              ×
            </button>
          </div>
          <div className="dlg-body" id="dlgBody">
            <div className="grid2">
              <div className="fld req">
                <label>Module</label>
                <div id="cbMod"></div>
              </div>
              <div className="fld req">
                <label>Field</label>
                <div id="cbField"></div>
              </div>
              <div className="fld">
                <label>
                  Amount field <span className="opt">(optional)</span>
                </label>
                <div id="cbCur"></div>
              </div>
            </div>
            <div className="colors-h">
              <h3>Colours for field values</h3>
              <span id="valCount"></span>
            </div>
            <p id="colorsEmpty">Choose a module and a field to colour its values.</p>
            <div id="colorsBox" hidden>
              <div className="stick">
                <div className="tools2">
                  <button
                    type="button"
                    className="lnk"
                    id="selMulti"
                    aria-pressed="false"
                    title="Turn on to pick several values by clicking them"
                  >
                    Select
                  </button>
                  <button
                    type="button"
                    className="lnk"
                    id="resetColors"
                    title="Restore each value's original colour"
                  >
                    Reset colours
                  </button>
                  <span id="selInfo" aria-live="polite"></span>
                </div>
                <div id="palette" role="group" aria-label="Colour palette"></div>
              </div>
              <div id="chips" role="group" aria-label="Field values"></div>
            </div>
          </div>
          <div className="dlg-foot">
            <span id="dlgHint" aria-live="polite"></span>
            <div className="btns">
              <button type="button" className="btn-cancel" id="dlgCancel">
                Cancel
              </button>
              <button type="submit" className="btn-save" id="dlgSave" disabled>
                Save
              </button>
            </div>
          </div>
        </form>
      </dialog>
    </div>
  )
}

export default ScorecardConfig
