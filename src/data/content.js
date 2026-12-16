export const profile = {
  name: 'Krushnadas Ashok Patil',
  shortName: 'Krushnadas Patil',
  role: 'Data Analyst',
  email: 'krushnadaspatil2004@gmail.com',
  phone: '+91 87672 58472',
  summary: 'I work with data to find the signal inside the noise — cleaning, modelling and translating information into clear visual stories that support better decisions.',
  intro: 'Making data\nspeak clearly.',
  location: 'India',
  image: '/kpimg.png',
  linkedin: '',
  github: 'https://github.com/krushnadaspatil2004-kap',
  resumeUrl: 'https://drive.google.com/file/d/1LU_kdo2iGN9AdmfO28I4VEx8RYX6PU01/view?usp=drive_link'
};

export const projects = [
  {
    number: '01', slug: 'hospital-beds', title: 'Hospital Beds\nManagement', shortTitle: 'Hospital Beds Management Dashboard',
    category: 'Healthcare analytics', year: '2026',
    description: 'A Power BI dashboard tracking bed availability, admissions and staffing through a five-table data model.',
    challenge: 'Hospital operations depend on a moving picture of capacity, admissions, refusals and staffing. The dashboard brings those operational signals into one view.',
    approach: 'Modelled five related tables and developed DAX measures for length of stay, admissions, refusals, satisfaction and staff attendance.',
    outcome: 'A consolidated operational view to track admission, refusal and satisfaction trends and identify capacity gaps and service-level bottlenecks.',
    tools: ['Power BI', 'DAX', 'Data Modeling'],
    facts: [{ value: '5', label: 'Table data model' }, { value: '9', label: 'DAX measures' }, { value: '3', label: 'Operational themes' }],
    visual: 'hospital',
    image: '/projects/hospital-dashboard.jpg',
    repoUrl: 'https://github.com/krushnadaspatil2004-kap/Hospital-Beds-Management-Dashboard'
  },
  {
    number: '02', slug: 'airline-profitability', title: 'Airline Route\nProfitability', shortTitle: 'Airline Route Profitability Dashboard',
    category: 'Commercial analytics', year: '2026',
    description: 'An interactive dashboard analysing route-level revenue, cost and profit from cleaned flight data.',
    challenge: 'Route performance is shaped by aircraft type, demand and seasonality. The analysis makes it easier to compare which routes perform well and which need attention.',
    approach: 'Prepared flight data with Python, NumPy and Pandas, then built seven DAX KPI measures and time intelligence around a Date table.',
    outcome: 'Seven visuals and six slicers help rank the most and least profitable routes across aircraft type, demand and season.',
    tools: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Power BI', 'DAX'],
    facts: [{ value: '7', label: 'DAX KPI measures' }, { value: '7', label: 'Visuals' }, { value: '6', label: 'Slicers' }],
    visual: 'airline',
    image: '/projects/airline-dashboard.jpg',
    repoUrl: 'https://github.com/krushnadaspatil2004-kap/Airline-Route-Profitability-'
  },
  {
    number: '03', slug: 'hr-attrition', title: 'HR Workforce &\nAttrition Analysis', shortTitle: 'HR Workforce & Attrition Analysis Dashboard',
    category: 'People analytics', year: '2026',
    description: 'A workforce dashboard exploring attrition by department, job role, age group and tenure.',
    challenge: 'A single attrition rate does not explain where turnover is concentrated. The analysis breaks workforce changes into meaningful employee groups.',
    approach: 'Used Python, NumPy, Pandas, Matplotlib and Seaborn alongside Power BI and DAX to structure the analysis and define workforce KPIs.',
    outcome: 'Six KPI cards, six breakdown charts and eight slicers help pinpoint high-turnover groups, including patterns associated with overtime.',
    tools: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Power BI', 'DAX'],
    facts: [{ value: '6', label: 'KPI cards' }, { value: '6', label: 'Breakdown charts' }, { value: '8', label: 'Slicers' }],
    visual: 'workforce',
    image: '/projects/hr-dashboard.jpg',
    repoUrl: 'https://github.com/krushnadaspatil2004-kap/HR-Workforce-Attrition-Analysis'
  }
];

export const skillGroups = [
  { title: 'Analysis & querying', items: ['SQL', 'Exploratory Data Analysis', 'Data Collection', 'Data Cleaning & Validation', 'Joins & Subqueries', 'Window Functions'] },
  { title: 'Programming', items: ['Python', 'Pandas', 'NumPy', 'Jupyter Notebook'] },
  { title: 'Business intelligence', items: ['Power BI', 'Tableau', 'DAX', 'Power Query', 'Data Modeling', 'Time Intelligence', 'Calculated Fields'] },
  { title: 'Excel & reporting', items: ['Pivot Tables', 'XLOOKUP', 'VLOOKUP', 'INDEX-MATCH', 'SUMIFS', 'COUNTIFS', 'Dashboards', 'Data Validation'] }
];

export const education = [
  { degree: 'B.Tech in Computer Science & Engineering', institute: 'Parul Institute of Technology', period: '2022 — 2026', result: 'CGPA 7.07 / 10' },
  { degree: '12th (HSC), Maharashtra State Board', institute: 'J.G. Natawadkar Jr. College', period: '2022', result: '76.17%' },
  { degree: '10th (SSC), Maharashtra State Board', institute: 'Eklavya Vidhyalaya', period: '2020', result: '72.40%' }
];
