export type EarlierWork = {
  name: string
  role: string
  note: string
}

export type EarlierWorkGroup = {
  company: string
  projects: EarlierWork[]
}

// Order = newest first, both groups and projects inside each group.
// ponytail: shared services (pmm-auth etc.) deliberately left out — products only.
export const EARLIER_WORK: EarlierWorkGroup[] = [
  {
    company: 'PMM Tech',
    projects: [
      { name: 'POS Resto', role: 'Lead Engineer', note: 'Point of sale for restaurants.' },
      { name: 'Berseri Mart', role: 'Engineer', note: 'Architecture and design system.' },
      { name: 'Bahaso', role: 'Support Engineer', note: 'Revamped the LMS for a language institute.' },
      { name: 'Storehub Warehouse', role: 'Lead Frontend Engineer', note: 'Leaner MPOS warehouse, hexagonal + DDD, design system from scratch.' },
      { name: 'MAS', role: 'Mobile Engineer', note: 'Muhammadiyah Academic System, a sub-product of BrightSchools.' },
      { name: 'Langithub', role: 'Lead Engineer', note: 'Muslim companion app for Langit Foundation: mobile, CMS and API.' },
      { name: 'Loyalty point app', role: 'Mobile Engineer', note: 'Flutter mobile app, solo.' },
    ],
  },
  {
    company: 'TalentCloud Sdn Bhd / Pinetop Technology Venture',
    projects: [{ name: 'Nova GPS Mobile', role: 'iOS Engineer', note: 'GPS fleet application.' }],
  },
  {
    company: 'Core Initiative Studio',
    projects: [
      { name: 'BPR Universal mobile banking app', role: 'Junior Mobile Engineer', note: 'UI implementation under a senior engineer.' },
      { name: 'IAI Chatbot', role: 'Mobile Engineer', note: 'Flutter mobile app, solo.' },
      { name: 'Oil collection app', role: 'Mobile Engineer', note: 'Flutter mobile app, solo.' },
      { name: 'Localoka', role: 'Support Mobile Engineer', note: 'Mobile app support.' },
      { name: 'Pgasus Money', role: 'Support Mobile Engineer', note: 'E-money app.' },
      { name: 'Salon booking', role: 'Frontend Engineer', note: 'Booking web app.' },
      { name: 'Real Estate Company Profile', role: 'Frontend Engineer', note: 'Company profile site for a real estate business.' },
    ],
  },
]
