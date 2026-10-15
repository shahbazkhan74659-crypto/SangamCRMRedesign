import './ListViewSkeleton.css'

const BODY_ROWS = Array.from({ length: 8 }, (_, i) => i)
const CELL_WIDTHS = ['18%', '14%', '12%', '14%', '12%', '10%', '20%']

function ListViewSkeleton() {
  return (
    <div className="lv-skel">
      <div className="lv-skel-breadcrumb">
        <span className="lv-skel-bar lv-skel-bar--crumb" />
        <span className="lv-skel-bar lv-skel-bar--crumb-sep" />
        <span className="lv-skel-bar lv-skel-bar--crumb-2" />
      </div>

      <div className="lv-skel-actionbar">
        <div className="lv-skel-ab-left">
          <span className="lv-skel-bar lv-skel-bar--select" />
        </div>
        <div className="lv-skel-ab-right">
          <span className="lv-skel-bar lv-skel-bar--icon" />
          <span className="lv-skel-bar lv-skel-bar--icon" />
          <span className="lv-skel-bar lv-skel-bar--icon" />
          <span className="lv-skel-bar lv-skel-bar--tab" />
        </div>
      </div>

      <div className="lv-skel-scorecard">
        {Array.from({ length: 5 }, (_, i) => (
          <span className="lv-skel-bar lv-skel-bar--score" key={i} />
        ))}
      </div>

      <div className="lv-skel-header">
        <span className="lv-skel-cell lv-skel-cell--checkbox" />
        <span className="lv-skel-cell lv-skel-cell--star" />
        {CELL_WIDTHS.map((w, i) => (
          <span className="lv-skel-cell" style={{ width: w }} key={i} />
        ))}
      </div>

      <div className="lv-skel-body">
        {BODY_ROWS.map((row) => (
          <div className="lv-skel-row" key={row}>
            <span className="lv-skel-cell lv-skel-cell--checkbox" />
            <span className="lv-skel-cell lv-skel-cell--star" />
            {CELL_WIDTHS.map((w, i) => (
              <span className="lv-skel-cell" style={{ width: w }} key={i}>
                <span className="lv-skel-shimmer" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ListViewSkeleton
