import './DashboardSkeleton.css'

const COLUMNS = [
  { title: 'Open', tiles: 6 },
  { title: 'Periodic', tiles: 6 },
  { title: 'Result', tiles: 3 },
]

function DashboardSkeleton() {
  return (
    <div className="dash-skel-body">
      {COLUMNS.map((col) => (
        <div className="dash-skel-column" key={col.title}>
          <div className="dash-skel-card">
            <div className="dash-skel-header">{col.title}</div>
            <div className="dash-skel-tiles">
              {Array.from({ length: col.tiles }, (_, i) => (
                <div className="dash-skel-tile" key={i} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default DashboardSkeleton
