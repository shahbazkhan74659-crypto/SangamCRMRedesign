import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import './Dashboard.css'
import DashboardColumn from './DashboardColumn'
import DashboardSkeleton from './DashboardSkeleton'
import Tile from './Tile'
import ResultBreakdownCard from './ResultBreakdownCard'
import { DASHBOARD_DATASETS, ACCENTS } from '../data/dashboardTiles'

const TODAY_LABEL = 'Today (08/10/2026)'

function Dashboard() {
  const [loading, setLoading] = useState(true)
  const { dashboardView } = useOutletContext() ?? {}
  const { openTiles, periodicTiles, result } = DASHBOARD_DATASETS[dashboardView] ?? DASHBOARD_DATASETS.mine

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [dashboardView])

  if (loading) {
    return <DashboardSkeleton />
  }

  return (
    <div className="dashboard-body">
      <DashboardColumn title="Open" icon="fa-folder-open" status={{ label: 'Active', dot: true }}>
        {openTiles.map((tile) => (
          <Tile key={tile.key} {...tile} />
        ))}
      </DashboardColumn>

      <DashboardColumn
        title="Periodic"
        icon="fa-calendar-alt"
        status={{ label: 'Timeline', icon: 'fa-history' }}
        dateLabel={TODAY_LABEL}
      >
        {periodicTiles.map((tile) => (
          <Tile key={tile.key} {...tile} />
        ))}
      </DashboardColumn>

      <DashboardColumn
        title="Result"
        icon="fa-chart-bar"
        status={{ label: 'Summary', icon: 'fa-check' }}
        dateLabel={TODAY_LABEL}
      >
        <ResultBreakdownCard
          title="Tickets"
          count={result.tickets.count}
          accent={ACCENTS.tickets}
          columns={3}
          items={result.tickets.items}
        />
        <Tile
          title="Completed Activities"
          count={result.completedActivities}
          accent={ACCENTS.activities}
          badge={null}
          fullWidth
        />
        <ResultBreakdownCard
          title="Opportunities"
          count={result.opportunities.count}
          accent={ACCENTS.opportunities}
          columns={2}
          items={result.opportunities.items}
        />
      </DashboardColumn>
    </div>
  )
}

export default Dashboard
