export const ACCENTS = {
  overdues: '#E74A3B',
  projects: '#AAB7B8',
  opportunities: '#319936',
  tickets: '#CA158A',
  bugs: '#EC7063',
  activities: '#4A90E2',
  attendances: '#4A90E2',
  messages: '#EB984E',
  contacts: '#AF7AC5',
  enquiries: '#71C3C3',
  companies: '#AF7AC5',
}

// Tile shape: { key, title, count, accent, badge: string|null, fullWidth?, tint? }
export const openTiles = [
  { key: 'overdues', title: 'Overdues', count: 2, accent: ACCENTS.overdues, badge: '$ 27K', fullWidth: true, tint: true },
  { key: 'projects', title: 'Projects', count: 0, accent: ACCENTS.projects, badge: null },
  { key: 'opportunities', title: 'Opportunities', count: 1, accent: ACCENTS.opportunities, badge: '$ 27K' },
  { key: 'tickets', title: 'Tickets', count: 0, accent: ACCENTS.tickets, badge: null },
  { key: 'bugs', title: 'Bugs', count: 0, accent: ACCENTS.bugs, badge: null },
  { key: 'activities', title: 'Activities', count: 0, accent: ACCENTS.activities, badge: '$ 0' },
  { key: 'attendances', title: 'Attendances', count: 1, accent: ACCENTS.attendances, badge: null },
  { key: 'messages', title: 'Messages', count: 0, accent: ACCENTS.messages, badge: null },
  { key: 'contacts', title: 'Contacts', count: 0, accent: ACCENTS.contacts, badge: null },
  { key: 'enquiries', title: 'Enquiries', count: 0, accent: ACCENTS.enquiries, badge: null },
  { key: 'companies', title: 'Companies', count: 0, accent: ACCENTS.companies, badge: null },
]

// Periodic column: same key order, no overdues tile, all counts 0
export const periodicTiles = [
  { key: 'projects', title: 'Projects', count: 0, accent: ACCENTS.projects, badge: null },
  { key: 'opportunities', title: 'Opportunities', count: 0, accent: ACCENTS.opportunities, badge: '$ 0' },
  { key: 'tickets', title: 'Tickets', count: 0, accent: ACCENTS.tickets, badge: null },
  { key: 'bugs', title: 'Bugs', count: 0, accent: ACCENTS.bugs, badge: '$ 0' },
  { key: 'activities', title: 'Activities', count: 0, accent: ACCENTS.activities, badge: '$ 0' },
  { key: 'attendances', title: 'Attendances', count: 0, accent: ACCENTS.attendances, badge: null },
  { key: 'messages', title: 'Messages', count: 0, accent: ACCENTS.messages, badge: null },
  { key: 'contacts', title: 'Contacts', count: 0, accent: ACCENTS.contacts, badge: null },
  { key: 'enquiries', title: 'Enquiries', count: 0, accent: ACCENTS.enquiries, badge: null },
  { key: 'companies', title: 'Companies', count: 0, accent: ACCENTS.companies, badge: null },
]
