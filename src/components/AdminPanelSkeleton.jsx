import './AdminPanelSkeleton.css'

const COLUMNS = [
  { sections: 4, bullets: [2, 3, 2, 2] },
  { sections: 3, bullets: [2, 2, 2] },
  { sections: 4, bullets: [1, 2, 1, 2] },
]

function AdminPanelSkeleton() {
  return (
    <div className="ap-skel">
      <div className="ap-skel-subheader">
        <span className="ap-skel-bar ap-skel-bar--title" />
        <span className="ap-skel-bar ap-skel-bar--search" />
      </div>

      <div className="ap-skel-grid">
        {COLUMNS.map((col, colIdx) => (
          <div className="ap-skel-col" key={colIdx}>
            <div className="ap-skel-heading">
              <span className="ap-skel-bar ap-skel-bar--icon" />
              <span className="ap-skel-bar ap-skel-bar--heading" />
            </div>
            {Array.from({ length: col.sections }, (_, sIdx) => (
              <div className="ap-skel-section" key={sIdx}>
                <span className="ap-skel-shimmer ap-skel-shimmer--title" />
                {Array.from({ length: col.bullets[sIdx] }, (_, bIdx) => (
                  <span className="ap-skel-shimmer ap-skel-shimmer--bullet" key={bIdx} />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminPanelSkeleton
