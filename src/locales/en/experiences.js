export const employmentHistory = [
  { company: 'Woongjin ThinkBig', department: 'DI Center', period: 'Oct 2026 – Present', current: true },
  { company: 'NewZen Solution', department: 'R&D Division', period: 'Dec 2020 – Oct 2025' },
];

export const certifications = [
  { name: 'Craftsman Computer Graphics Operation', agency: 'Human Resources Development Service of Korea', date: 'Oct 2020' },
  { name: 'Craftsman Web Design', agency: 'Human Resources Development Service of Korea', date: 'Sep 2020' },
  { name: 'GTQ (Graphic Technology Qualification) Level 1', agency: 'Korea Productivity Center', date: 'Aug 2020' },
];

// 키는 data/experiences.js의 id와 같다.
const experiences = {
  nzBoard: {
    title: 'NewZen Board (Program Manual Website) Renewal',
    period: 'Jun 2025 – Oct 2025 (5 months)',
    achievement: 'Rebuilt the entire project on React + TypeScript, improving stability and maintainability',
    resumeAchievement: 'Fully rebuilt a legacy board system on React + TypeScript, stabilizing state flow, making maintenance more efficient and raising new-feature development productivity by about 30%',
    roles: [
      {
        title: '1. Project restructuring and UI development with React + TypeScript',
        details: ['Split the existing structure into components and defined types to create a stable environment for UI development'],
      },
      {
        title: '2. Global state management and UI state flow with Zustand',
        details: ['Managed depth levels and selection state so that state flows reliably through the tree-structured UI'],
      },
      {
        title: '3. Shared components and reusable UI',
        details: ['Built shared UI components such as Dropdown, Dialog and Tab for consistency and reuse across screens'],
      },
      {
        title: '4. Improved SCSS structure',
        details: ['Applied component-level styling to form a style structure that is easy to maintain and extend'],
      },
      {
        title: '5. Collaboration and requirements',
        details: ['Worked with design and backend on UI implementation, feature requirements and scheduling'],
      },
    ],
    skills: [
      'Component-based UI development in a React + TypeScript SPA',
      'Global state management with Zustand and UI state control for depth-based menus',
      'Component-level SCSS styling with a maintainable structure',
      'CKEditor 5 customization (toolbar, Korean UI, image upload and other editor improvements)',
      'UI implementation from Zeplin designs in collaboration with a designer',
      'Version control and code integration with Git in a team environment',
    ],
  },
  zReport: {
    title: 'Z Report (Report Tool) Web Conversion',
    period: 'Sep 2024 – Jan 2025 (5 months)',
    achievement: 'Brought an existing report editor to the web, making it easier to access and its UI more consistent',
    resumeAchievement: 'Brought an existing report editor to the web, making it easier to access, keeping the UI consistent and improving both usability and data readability',
    roles: [
      {
        title: '1. Report editor UI development and structuring',
        details: ['Reorganized a complex editing screen for the web and built the UI screen by screen'],
      },
      {
        title: '2. Shared UI components and reuse',
        details: ['Standardized buttons, panels and input elements to improve UI consistency and work efficiency across screens'],
      },
      {
        title: '3. Collaborative UI implementation and requirements',
        details: ['Built the UI from Zeplin designs and used Jira to track issues and apply revisions'],
      },
    ],
    skills: [
      'Version control and code integration with Git in a team environment',
      'Issue tracking and team collaboration with Jira',
      'UI implementation from Zeplin designs in collaboration with a designer',
    ],
  },
  beyond: {
    title: 'Beyond Financial Report (Financial Data Dashboard)',
    period: 'Jun 2024 – Sep 2024 (4 months)',
    achievement: 'Built a parameter-driven dashboard that visualizes financial data, making information faster to look up',
    resumeAchievement: 'Simplified how users look up and review data with parameter-based queries and a Chart.js dashboard, cutting the time needed to check data by about 25%',
    roles: [
      {
        title: '1. Financial data dashboard',
        details: [
          'Retrieved data by company code and reference month, then visualized it as graphs and charts with Chart.js',
          'Applied a responsive layout so that the dashboard stays reliable at different resolutions',
        ],
      },
      {
        title: '2. Backend API integration and data processing',
        details: ['Processed JSON data from the API item by item and bound it to the dashboard UI'],
      },
      {
        title: '3. Dynamic screens driven by parameters',
        details: ['Built a structure in which the same screen updates in real time as the company or period changes'],
      },
      {
        title: '4. Printable financial report',
        details: [
          'Provided a printable version of the dashboard at the client’s request',
          'Integrated OZReport to output reports based on the financial data',
        ],
      },
    ],
    skills: [
      'Version control and code integration with Git in a team environment',
      'Backend API integration, JSON data processing and binding',
      'Dynamic screens and state flow control based on parameters',
      'Data visualization and dashboard UI with Chart.js',
      'Printable reports through OZReport integration',
    ],
  },
  bizbooks: {
    title: 'Bizbooks (Tax Business Platform) Operation and Enhancement',
    period: 'Jun 2021 – Oct 2025 (ongoing operation and enhancement)',
    achievement: 'Continuously added features and menus and renewed screens for a long-running service, keeping maintenance efficient and screens consistent through component-level structuring',
    resumeAchievement: 'Kept a long-running service stable and made maintenance more efficient through ongoing feature enhancements and UI restructuring',
    roles: [
      {
        title: '1. New platform features and screens',
        details: ['Built new menus and screens to meet feature requirements, structured to extend along with the existing system'],
      },
      {
        title: '2. Production maintenance and issue response',
        details: [
          'Analyzed and fixed UI errors and functional issues in production to keep the service stable',
          'Handled a wide range of change requests while maintaining screen quality and consistency',
        ],
      },
      {
        title: '3. UI renewal and screen improvements',
        details: ['Reworked existing screens to match design changes and applied consistent styles based on shared UI'],
      },
      {
        title: '4. Shared UI structure and less repetitive work',
        details: ['Separated common elements such as buttons, tables and modals to increase reuse and minimize repetitive work'],
      },
    ],
    skills: [
      'Data grid UI with Toast Grid',
      'Data visualization with Chart.js',
      'Version control and collaboration with Git',
    ],
  },
  nzHome: {
    title: 'Operation and Renewal of the Corporate Website and Microsites',
    period: 'Throughout employment (ongoing builds and maintenance)',
    achievement: 'Built and operated the corporate website and a number of microsites, continuously improving user experience and site quality through UI development and SEO work',
    resumeAchievement: 'Built and operated the corporate website and a number of microsites, continuously improving user experience and site quality through UI development and SEO work',
    roles: [
      {
        title: '1. Main page interactions on the corporate website',
        details: [
          'Built an interactive UI whose animations play according to scroll position with AOS, Waypoints and CountUp.js',
          'Adjusted event conditions based on when elements enter the screen to create a natural user flow',
        ],
      },
      {
        title: '2. Image library gallery and customization',
        details: [
          'Implemented image preview and zoom based on the Magnify.js plugin',
          'Added aspect-ratio preservation, mouse-wheel zoom and tagging to overcome the limits of the default features',
        ],
      },
      {
        title: '3. File downloads and issue fixes',
        details: [
          'Implemented image downloads with Ajax',
          'Fixed an encoding problem with Korean file names so that files download correctly',
        ],
      },
      {
        title: '4. SEO and web quality improvements',
        details: ['Audited performance, accessibility and SEO with Google Lighthouse, then optimized images and improved markup'],
      },
      {
        title: '5. New product microsites and maintenance',
        details: [],
      },
    ],
    skills: [
      'Scroll-based interactions and event control with AOS, Waypoints and CountUp.js',
      'Gallery implementation and feature extension by customizing Magnify.js',
      'Ajax-based file downloads and handling of encoding issues',
      'Performance, accessibility and SEO improvements based on Google Lighthouse',
    ],
  },
};

export default experiences;
