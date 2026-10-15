import './Dashboard.css'
import DashboardColumn from './DashboardColumn'
import Tile from './Tile'
import ResultBreakdownCard from './ResultBreakdownCard'
import { openTiles, periodicTiles, ACCENTS } from '../data/dashboardTiles'

const TODAY_LABEL = 'Today (08/10/2026)'

function Dashboard() {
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
          count={0}
          accent={ACCENTS.tickets}
          columns={3}
          items={[
            { label: 'High', value: 0, dot: '#f43f5e' },
            { label: 'Medium', value: 0, dot: '#f59e0b' },
            { label: 'Low', value: 0, dot: '#94a3b8' },
          ]}
        />
        <Tile title="Completed Activities" count={0} accent={ACCENTS.activities} badge={null} fullWidth />
        <ResultBreakdownCard
          title="Opportunities"
          count={0}
          accent={ACCENTS.opportunities}
          columns={2}
          items={[
            { label: 'Negotiation/Review', value: '$0', pill: true, pillColor: '#10b981' },
            { label: 'On Hold', value: '$0', pill: true, pillColor: '#f43f5e' },
            { label: 'Closed Won', value: '$0', pill: true, pillColor: '#10b981' },
            { label: 'Closed Lost', value: '$0', pill: true, pillColor: '#f43f5e' },
          ]}
        />
      </DashboardColumn>
    </div>
  )
}

export default Dashboard
