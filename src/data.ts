// Marquee items: [label, inline style]. Mixed type styles give a "logo strip" feel without inventing client names.
export const HERO_MARQUEE: [string, string][] = [
  ['Automation', 'font-family:Georgia,serif;font-weight:700;letter-spacing:-.02em;font-size:15px'],
  ['DASHBOARDS', 'font-family:Arial,sans-serif;font-weight:900;letter-spacing:.08em;font-size:13px'],
  ['Reporting', 'font-family:"Trebuchet MS",sans-serif;font-weight:600;letter-spacing:.01em;font-size:15px;font-style:italic'],
  ['IT SUPPORT', 'font-family:"Courier New",monospace;font-weight:700;letter-spacing:.12em;font-size:13px'],
  ['Advisory', 'font-family:Palatino,"Book Antiqua",serif;font-weight:400;letter-spacing:-.01em;font-size:16px'],
  ['TRAINING', 'font-family:Impact,"Arial Narrow",sans-serif;font-weight:400;letter-spacing:.04em;font-size:14px'],
  ['Integrations', 'font-family:Verdana,sans-serif;font-weight:700;letter-spacing:-.03em;font-size:13px'],
]

export const SYSTEMS_MARQUEE: [string, string][] = [
  ['Spreadsheets', 'font-family:"Times New Roman",serif;font-weight:400;letter-spacing:.02em;font-size:14px'],
  ['CRM SYSTEMS', 'font-family:"Arial Black",Arial,sans-serif;font-weight:900;letter-spacing:.08em;font-size:16px'],
  ['Accounting tools', 'font-family:Georgia,serif;font-weight:600;letter-spacing:-.02em;font-size:17px'],
  ['Payments', 'font-family:Helvetica,Arial,sans-serif;font-weight:700;letter-spacing:-.01em;font-size:15px'],
  ['INVENTORY', 'font-family:Verdana,sans-serif;font-weight:700;letter-spacing:.06em;font-size:14px'],
  ['Workflow automation', 'font-family:"Courier New",monospace;font-weight:700;letter-spacing:.04em;font-size:14px'],
  ['Cloud storage', 'font-family:Palatino,serif;font-weight:500;letter-spacing:.03em;font-size:15px'],
]

export interface Service {
  title: string
  text: string
  base: string
  a: string
  b: string
  c: string
}

export const SERVICES: Service[] = [
  { title: 'Process automation', text: 'Reducing unnecessary manual work and improving repeatable processes, so your team spends time on what matters.', base: '#e6f4e8', a: '#2fae58', b: '#f4b63f', c: '#b9c2f2' },
  { title: 'Software and tool selection', text: 'Choosing, setting up and using the right solutions for your size and budget, without paying for what you don’t need.', base: '#fdf0d2', a: '#f4b63f', b: '#2fae58', c: '#f6c6b8' },
  { title: 'Data, reporting and dashboards', text: 'Making your information easier to organise, interpret and act on, so decisions rest on clear numbers.', base: '#e4e8fb', a: '#8e9cf0', b: '#2fae58', c: '#f4b63f' },
  { title: 'Digital transformation', text: 'Helping small and mid-sized businesses adopt more effective systems, one practical step at a time.', base: '#fbe6df', a: '#e07a5f', b: '#f4b63f', c: '#2fae58' },
  { title: 'Technology advisory and IT support', text: 'Practical guidance and technical assistance, so you have someone to call when something isn’t working.', base: '#dff3e4', a: '#2fae58', b: '#8e9cf0', c: '#f4b63f' },
]

export const STEPS = [
  { n: '01', title: 'Listen', text: 'We learn your business and the problem you face.', bg: '#bfe8cc' },
  { n: '02', title: 'Diagnose', text: 'We assess current processes, tools and gaps.', bg: '#dde2f7' },
  { n: '03', title: 'Recommend', text: 'Clear, affordable solutions suited to your size.', bg: '#fdecc4' },
  { n: '04', title: 'Implement', text: 'We set it up, integrate it and train your team.', bg: '#fbd9d0' },
  { n: '05', title: 'Support', text: 'We follow up, measure results and improve over time.', bg: '#ece6d6' },
]

export const SAMPLE_ISSUE = [
  { title: 'Stop chasing invoices by hand', text: 'Set up automatic payment reminders in one afternoon.', bg: '#bfe8cc' },
  { title: 'Choosing software without overpaying', text: 'A checklist to compare tools for your size and budget.', bg: '#dde2f7' },
  { title: 'Build a one-page sales dashboard', text: 'Turn your spreadsheet into a view you check every Monday.', bg: '#fdecc4' },
]

export const CONTACT = { email: 'thegreenprojectinc@gmail.com', phone: '08144910018', instagram: '@the_greenprojectinc' }
