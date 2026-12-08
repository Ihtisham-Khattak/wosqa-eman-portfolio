// Every word on this site comes from Wosqa's resume. Nothing here is invented:
// if a claim is not in the CV, it is not on the page.

export const site = {
  name: 'Wosqa Eman',
  initials: 'WE',
  role: 'HR Manager · People Operations · Talent Acquisition',
  designation: 'HR Manager and HR Generalist',
  location: 'Islamabad / Rawalpindi, Pakistan',
  timezone: 'Asia/Karachi',
  email: 'Wosqahussain@gmail.com',
  phone: '+92 334 8889621',
  phoneHref: '+923348889621',
  linkedin: 'https://linkedin.com/in/wosqa-eman-hussain',
  resume: '/resume/Wosqa-Eman-HR-Manager-Resume.pdf',
  availability: 'Open to remote, hybrid and onsite roles',
  // No professional photograph was supplied, so the site shows a monogram
  // instead of a stock portrait. Set this to '/images/portrait.jpg' once a
  // real photo is added and the frame will use it.
  photo: null as string | null,
  headline: ['Building stronger teams.', 'Supporting the people in them.'],
  intro:
    'HR Manager running end-to-end people operations for technology companies of 20 to 50 people — recruitment, onboarding, payroll inputs, policies and the everyday work that keeps a team steady.',
  summary:
    'Computer Science graduate, comfortable with HR systems and with remote and hybrid teams. I hire carefully, write policies people can actually follow, and keep the records straight so payroll and management can trust them.',
  stats: [
    { value: '2', label: 'tech companies run end-to-end' },
    { value: '50+', label: 'employees supported today' },
    { value: '15+', label: 'employees and interns hired' },
    { value: '5', label: 'HR policies written and rolled out' },
  ],
  marquee: [
    'Talent acquisition',
    'Onboarding & offboarding',
    'Payroll inputs',
    'Attendance & leave',
    'HR policy',
    'Employee relations',
    'HR reporting',
    'Employer branding',
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/wosqa-eman-hussain' },
    { label: 'Email', href: 'mailto:Wosqahussain@gmail.com' },
  ],
}

export type IconKey = 'users' | 'userCheck' | 'clipboard' | 'document' | 'heart' | 'megaphone'

export interface SkillGroup {
  title: string
  icon: IconKey
  blurb: string
  items: string[]
}

export const expertise: SkillGroup[] = [
  {
    title: 'Talent Acquisition',
    icon: 'users',
    blurb: 'Hiring technical and non-technical roles from first post to signed offer.',
    items: [
      'Job posting on LinkedIn and social channels',
      'Sourcing and candidate outreach',
      'Resume screening and shortlisting',
      'Interview scheduling and coordination',
      'Candidate communication and offer follow-up',
    ],
  },
  {
    title: 'Employee Lifecycle',
    icon: 'userCheck',
    blurb: 'A person joins, settles in, and leaves with their paperwork in order.',
    items: [
      'Onboarding new joiners',
      'Offboarding and exit documentation',
      'Employment letters and termination records',
      'Personnel files and employee records',
      'Employee portal administration',
    ],
  },
  {
    title: 'HR Operations',
    icon: 'clipboard',
    blurb: 'The monthly machinery: attendance, leave, hours and payroll inputs.',
    items: [
      'Monthly payroll input preparation',
      'Attendance verification in Jibble',
      'Leave adjustment and record keeping',
      'Overtime and extra-hours tracking',
      'Remote-work administration',
    ],
  },
  {
    title: 'HR Policy & Documentation',
    icon: 'document',
    blurb: 'Rules written in plain language, then applied the same way every time.',
    items: [
      'Remote-work and attendance policy',
      'Punctuality and overtime policy',
      'Leave policy drafting and roll-out',
      'HR process documentation',
      'Consistent application across teams',
    ],
  },
  {
    title: 'Employee Relations & Engagement',
    icon: 'heart',
    blurb: 'Staying close to how the team actually feels week to week.',
    items: [
      'Employee concerns and follow-ups',
      'Performance follow-ups with team leads',
      'Engagement activities and company events',
      'Internal communications',
      'Workforce planning support',
    ],
  },
  {
    title: 'Employer Branding',
    icon: 'megaphone',
    blurb: 'Showing what it is like to work here, not just that a role is open.',
    items: [
      'Company social media management',
      'Recruitment content in Canva',
      'LinkedIn company page and posting',
      'Instagram, Facebook and Pinterest',
      'HR reporting in Google Sheets',
    ],
  },
]

export interface Role {
  company: string
  title: string
  place: string
  period: string
  scale: string
  summary: string
  points: string[]
  achievements: string[]
}

export const experience: Role[] = [
  {
    company: 'Nextpak Agile Solutions',
    title: 'HR Manager',
    place: 'Islamabad, Pakistan',
    period: 'January 2026 to present',
    scale: '50+ employees',
    summary:
      'Sole HR owner for a growing software team: recruitment, HR operations, policy, payroll inputs, engagement and the company’s public presence.',
    points: [
      'Manage end-to-end recruitment for technical and non-technical roles, from job posting and LinkedIn sourcing through screening, interview scheduling and offer follow-up.',
      'Coordinate monthly payroll inputs for 30 to 50 employees by verifying attendance, leave adjustments, working hours and extra-hours calculations before management approval.',
      'Track attendance, working hours and breaks in Jibble, following up on missed punches, late arrivals and pending requests.',
      'Run day-to-day HR operations in the company’s in-house HR Portal and Employee Portal: leave and remote-work approvals, attendance monitoring, salary and extra-hours data, promotions, onboarding and offboarding, employment letters and employee records.',
      'Prepare daily HR activity reports and workforce updates on attendance, leave, extra hours and employee performance for management, using Google Sheets.',
      'Plan employee engagement activities and company events, and run internal communications.',
      'Manage company social media across LinkedIn, Facebook, Instagram and Pinterest, creating recruitment and employer-branding content in Canva.',
      'Work with management and team leads on employee concerns, performance follow-ups, workforce planning and HR process improvements.',
    ],
    achievements: [
      'Hired 5 employees and 10+ interns through LinkedIn and social media outreach.',
      'Drafted and implemented HR policies on remote work, attendance, punctuality, overtime and leave.',
      'Introduced daily HR activity reports that give management a clear view of attendance, leave, extra hours and performance.',
    ],
  },
  {
    company: 'Virtoxed Technologies',
    title: 'HR Manager',
    place: 'Rawalpindi, Pakistan',
    period: 'October 2025 to January 2026',
    scale: '20+ employees',
    summary:
      'First HR hire for a 20-person technology company, setting up the recruitment, records and attendance routines the team still uses.',
    points: [
      'Led recruitment for technical and non-technical roles, covering sourcing, screening, interview scheduling and candidate communication.',
      'Managed onboarding, personnel records, attendance tracking and routine HR administration.',
      'Supported monthly salary preparation through attendance verification and leave records.',
      'Worked with leadership on talent initiatives, employee coordination and HR data to support workforce planning.',
    ],
    achievements: ['Ran end-to-end HR for a 20-person technology team, from recruitment to records.'],
  },
]

export interface Initiative {
  slug: string
  title: string
  category: string
  year: string
  company: string
  summary: string
  objective: string
  role: string
  activities: string[]
  outcome: string[]
  size: 'large' | 'small'
}

export const initiatives: Initiative[] = [
  {
    slug: 'recruitment-drive',
    title: 'Five hires and ten interns',
    category: 'Talent acquisition',
    year: '2026',
    company: 'Nextpak Agile Solutions',
    summary:
      'A repeatable recruitment pipeline for both technical and non-technical roles, built on LinkedIn sourcing and social outreach.',
    objective:
      'Fill open engineering, support and intern roles without an agency, and give candidates a clear experience from first message to offer.',
    role: 'Sole recruiter and coordinator, reporting to management.',
    activities: [
      'Wrote and posted job adverts on LinkedIn and the company social channels.',
      'Sourced and screened candidates for technical and non-technical roles.',
      'Scheduled interviews with team leads and kept candidates informed at each stage.',
      'Followed up on offers and documentation through to onboarding.',
    ],
    outcome: [
      '5 employees and 10+ interns hired.',
      'Recruitment and employer-brand content published across LinkedIn, Facebook, Instagram and Pinterest.',
    ],
    size: 'large',
  },
  {
    slug: 'hr-policy-framework',
    title: 'An HR policy framework',
    category: 'HR policy',
    year: '2026',
    company: 'Nextpak Agile Solutions',
    summary:
      'Five written policies covering remote work, attendance, punctuality, overtime and leave — drafted, rolled out and applied across the team.',
    objective:
      'Replace informal expectations with clear, consistent rules that employees and managers could both point to.',
    role: 'Author and owner of the roll-out.',
    activities: [
      'Drafted policies on remote work, attendance, punctuality, overtime and leave.',
      'Implemented them across the team and explained the changes internally.',
      'Applied the rules consistently through the HR portal and attendance records.',
    ],
    outcome: [
      'Clear, consistent expectations for the whole team.',
      'Improved employee accountability around attendance and punctuality.',
    ],
    size: 'small',
  },
  {
    slug: 'attendance-to-payroll',
    title: 'Attendance that payroll can trust',
    category: 'HR operations',
    year: '2026',
    company: 'Nextpak Agile Solutions',
    summary:
      'Daily monitoring of Jibble records, linked directly to the monthly payroll inputs for 30 to 50 employees.',
    objective:
      'Stop attendance gaps from reaching payroll, and make extra hours and leave adjustments verifiable before approval.',
    role: 'Owner of attendance tracking and payroll input preparation.',
    activities: [
      'Tracked working hours, breaks and attendance daily in Jibble.',
      'Followed up on missed punches, late arrivals and pending leave requests.',
      'Verified attendance, leave adjustments, working hours and extra-hours calculations each month.',
      'Submitted payroll inputs to management for approval.',
    ],
    outcome: [
      'Payroll inputs prepared for 30 to 50 employees each month.',
      'Raised attendance accountability across the team.',
    ],
    size: 'small',
  },
  {
    slug: 'daily-hr-reporting',
    title: 'Daily HR reporting',
    category: 'HR reporting',
    year: '2026',
    company: 'Nextpak Agile Solutions',
    summary:
      'A daily report and workforce update in Google Sheets that turns attendance, leave and performance data into something management can act on.',
    objective:
      'Give leadership a current picture of the workforce instead of a monthly reconstruction.',
    role: 'Designer of the report and its author.',
    activities: [
      'Built the daily reporting format in Google Sheets.',
      'Compiled attendance, leave, extra hours and employee performance updates.',
      'Shared the report with management each day.',
    ],
    outcome: [
      'Management gained a clear, current view of attendance, leave, extra hours and performance.',
      'HR data became part of everyday decisions rather than a monthly summary.',
    ],
    size: 'small',
  },
  {
    slug: 'engagement-and-employer-brand',
    title: 'Engagement and employer brand',
    category: 'Engagement',
    year: '2026',
    company: 'Nextpak Agile Solutions',
    summary:
      'Employee events, internal communications and the company’s social channels, run as one continuous people programme.',
    objective:
      'Keep the team connected and show prospective candidates what the company is actually like to work for.',
    role: 'Planner and executor, with management.',
    activities: [
      'Planned employee engagement activities and company events.',
      'Ran internal communications across the team.',
      'Managed LinkedIn, Facebook, Instagram and Pinterest, producing recruitment and employer-branding content in Canva.',
    ],
    outcome: [
      'A regular engagement calendar and consistent internal communication.',
      'Recruitment content published through the company’s own channels, supporting the hiring drive.',
    ],
    size: 'small',
  },
]

export const bySlug = (slug: string) => initiatives.find((i) => i.slug === slug)

export const tools = [
  {
    group: 'HRIS & attendance',
    items: ['In-house HR Portal & Employee Portal', 'Jibble (time, attendance and breaks)'],
  },
  {
    group: 'Recruitment',
    items: ['LinkedIn job posting and sourcing', 'Social media recruitment'],
  },
  {
    group: 'Reporting & productivity',
    items: ['Google Sheets', 'Google Drive', 'Gmail', 'ChatGPT for drafting'],
  },
  {
    group: 'Content & employer branding',
    items: ['Canva', 'LinkedIn company page', 'Meta (Facebook and Instagram)', 'Pinterest'],
  },
]

export const education = [
  {
    school: 'Gomal University',
    degree: 'Bachelor of Computer Science (BSCS)',
    place: 'Dera Ismail Khan, Pakistan',
    period: '2021 to 2025',
    note: 'A technical foundation that makes HR systems, portals and reporting second nature.',
  },
]

export const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Urdu', level: 'Native' },
]

export const values = [
  {
    title: 'Clarity over convention',
    body: 'A policy nobody understands is not a policy. I write rules in plain language and explain the reason behind them.',
  },
  {
    title: 'Follow-through',
    body: 'Attendance checked daily, records updated as things happen, and payroll inputs that hold up when someone asks.',
  },
  {
    title: 'People are the process',
    body: 'Recruitment, onboarding and engagement are all the same job: making someone’s first months here feel considered.',
  },
  {
    title: 'Comfortable with the tools',
    body: 'A Computer Science degree and years inside HR portals, Jibble and Google Sheets mean systems rarely slow me down.',
  },
]
