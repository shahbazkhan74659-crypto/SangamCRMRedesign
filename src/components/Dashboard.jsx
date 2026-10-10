import './Dashboard.css'
import DashboardColumn from './DashboardColumn'
import Tile from './Tile'
import ResultBreakdownCard from './ResultBreakdownCard'
import { openTiles, periodicTiles, ACCENTS } from '../data/dashboardTiles'

const TODAY_LABEL = 'Today (08/10/2026)'

function Dashboard() {
  return (
    <div className="dashboard-body">
      <DashboardColumn title="Open">
        {openTiles.map((tile) => (
          <Tile key={tile.key} {...tile} />
        ))}
      </DashboardColumn>

      <DashboardColumn title="Periodic" dateLabel={TODAY_LABEL}>
        {periodicTiles.map((tile) => (
          <Tile key={tile.key} {...tile} />
        ))}
      </DashboardColumn>

      <DashboardColumn title="Result" dateLabel={TODAY_LABEL}>
        <ResultBreakdownCard
          title="Tickets(0)"
          accent={ACCENTS.tickets}
          positiveItems={[{ label: 'High', value: 0 }]}
          negativeItems={[
            { label: 'Medium', value: 0 },
            { label: 'Low', value: 0 },
          ]}
        />
        <Tile
          title="Completed Activities"
          count={0}
          accent={ACCENTS.activities}
          badge={null}
          fullWidth
        />
        <ResultBreakdownCard
          title="Opportunities (0)"
          accent={ACCENTS.opportunities}
          positiveItems={[
            { label: 'Negotiation/Review', value: '$0', pill: true },
            { label: 'Closed Won', value: '$0', pill: true },
          ]}
          negativeItems={[
            { label: 'On Hold', value: '$0', pill: true },
            { label: 'Closed Lost', value: '$0', pill: true },
          ]}
        />
      </DashboardColumn>
    </div>
  )
}

export default Dashboard
