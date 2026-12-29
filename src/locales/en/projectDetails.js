import details from '../../data/projectDetails';
import { localizeDetails } from './localize';

const sectionTitles = {
  features: '✨ Key Features',
  troubleshooting: '💫 Troubleshooting',
};

// 프로젝트와 items의 키는 data/projectDetails.js의 id와 같고, screens는 작업 화면과 순서가 같다.
const text = {
  nzBoard: {
    summary: [
      'NewZen Board (program manual website) renewal project',
      'Rebuilt a legacy Vanilla JS system on React + TypeScript to improve stability and maintainability.',
    ],
    description: ['An integrated website for viewing, searching, creating, editing and deleting the manuals of every NewZen program'],
    items: {
      'react-typescript': {
        title: 'Frontend development with React + TypeScript',
        bullets: [
          'Built the frontend with React + TypeScript components, modularizing each screen into a UI structure designed for maintenance',
          'Designed a data-driven UI flow in which screens change dynamically with the selected program and category',
        ],
      },
      zustand: {
        title: 'Global state management structure (Zustand)',
        bullets: [
          'Managed the selected program and depth hierarchy globally to keep state consistent between screens',
          'Passed the currently selected category to the writing screen automatically, making manuals easier to write',
        ],
      },
      'tree-menu': {
        title: 'Hierarchical tree menu',
        bullets: [
          'Built a four-level (Depth 1–4) category tree so that users can browse each program’s manuals systematically',
          'Linked menu selection to category data and state so that the related manual list and editing screen update dynamically',
        ],
      },
      'common-ui': {
        title: 'Shared UI components',
        bullets: [
          'Built reusable UI components such as Dropdown, Dialog and CheckBox',
          'Separated the header and depth menu (TabListDepth) into components to improve UI reuse and code maintainability',
        ],
      },
      manual: {
        title: 'Manual management',
        bullets: [
          'Implemented CKEditor-based writing so that manuals can be created and edited for each program',
          'Connected creating, editing and deleting manuals to a REST API so that the UI updates dynamically with the data',
        ],
      },
      admin: {
        title: 'Admin mode',
        bullets: [
          'Implemented admin screens for managing program and category (Depth 1–4) information',
          'Built an admin editing page for adding, editing and deleting categories',
          'Linked the editor to the tree menu so that the selected category can be edited and the UI stays in sync with state after changes',
        ],
      },
      'menu-selection': {
        title: 'Menu selection conflict when moving from search to a menu',
        bullets: [
          '**[Problem]** When users opened a post from the search results, the automatic menu selection conflicted with the existing menu loading logic and selected the wrong menu',
          '**[Solution]** Managed menu state globally with `Zustand` and separated the logic so that menu state is set step by step from the category information when coming from search',
          '**[Takeaway]** I learned that UI state can conflict when several pieces of logic change it at the same time.',
        ],
      },
      'ckeditor-types': {
        title: 'TypeScript not recognizing a custom CKEditor build',
        bullets: [
          '**[Problem]** TypeScript could not recognize the module types of the custom CKEditor build, which caused compile errors',
          '**[Solution]** Added a `.d.ts` module declaration file to the custom build path so that TypeScript recognizes the module',
          '**[Takeaway]** I learned how important it is to manage type declarations when customizing external libraries.',
        ],
      },
      'ckeditor-content': {
        title: 'CKEditor content rendering errors',
        bullets: [
          '**[Problem]** When post content was rendered in CKEditor as is on the edit page, certain strings were parsed as tags and the editor failed to load',
          '**[Solution]** Parsed and sanitized the HTML with `DOMParser` and `DOMPurify` before passing it to CKEditor',
          '**[Takeaway]** I learned that HTML content based on user input needs to be sanitized before rendering.',
        ],
      },
      'search-url': {
        title: 'Syncing PDF download search state with the URL',
        bullets: [
          '**[Problem]** The search term and filters were not synced with the URL, so the search state was lost on refresh or browser navigation',
          '**[Solution]** Synced the URL and search state using `Zustand`, `URLSearchParams` and `history.pushState`',
          '**[Takeaway]** I learned why search features should manage the URL and UI state together.',
        ],
      },
    },
    screens: [
      'Login', 'Main', 'Main (sidebar)', 'Main (search)', 'Search results',
      'Write a post', 'Edit a post', 'Edit categories', 'PDF download', 'PDF download demo',
    ],
  },
  zReport: {
    summary: [
      'Converting an in-house report tool into a web-based service',
      'Brought report viewing and management to the web, making the tool easier to access and use.',
    ],
    description: ['A web-based report management system, used by company employees, for creating, editing and viewing reports'],
    items: {
      'web-ui': {
        title: 'Web UI for the report management system',
        bullets: [
          'Handled UI development for all screens in a project that converted an in-house report program into a web-based report management system',
          'Built the screens for creating, editing and viewing reports as a user interface suited to the web',
        ],
      },
      'backend-collaboration': {
        title: 'Screen development with backend developers',
        bullets: [
          'Worked with backend developers from other departments to build the UI around the API structure and data flow',
          'Shared opinions on data structures and feature behavior so that screens and features worked together naturally',
        ],
      },
      jira: {
        title: 'Collaboration and scheduling with Jira',
        bullets: [
          'Received issues and managed progress and schedules systematically in Jira',
          'Shared work and feedback by issue, gaining experience with a team collaboration process',
        ],
      },
      'common-ui': {
        title: 'Shared UI modules',
        bullets: [
          'Turned modals and frequently repeated UI elements into shared modules to increase reuse in screen development',
          'Organized shared styles to keep the UI consistent throughout the project',
        ],
      },
      schedule: {
        title: 'Screen development and schedule coordination',
        bullets: [
          'Handled UI development for all project screens and regularly shared schedules and progress in step with feature development',
          'Contributed to project progress by adjusting priorities to the development schedule and the state of each feature',
        ],
      },
      'ui-alignment': {
        title: 'Agreeing on how to present features in the UI',
        bullets: [
          '**[Problem]** There were no clear criteria for how new features should appear in the UI, so developers in other departments understood them differently',
          '**[Solution]** Organized the UI structure around feature requirements and data flow, then agreed on the screen layout in meetings with the people in charge',
          '**[Takeaway]** I learned the value of understanding how a feature works first, then discussing the UI and aligning on a direction together.',
        ],
      },
      'schedule-dependency': {
        title: 'Managing schedule dependencies in a team project',
        bullets: [
          '**[Problem]** With several developers working at the same time, frontend work sometimes had to wait for backend development',
          '**[Solution]** Tracked issues in `Jira` and adjusted priorities to the backend schedule to use working time efficiently',
          '**[Takeaway]** I learned that in team projects, planning around the overall schedule and workflow matters as much as individual speed.',
        ],
      },
    },
    screens: ['Edit mode 1', 'Text editing', 'Script editing', 'Z Report demo'],
  },
  beyond: {
    summary: [
      'Beyond Financial Report (financial data dashboard for businesses)',
      'Built a web dashboard for viewing financial data and used data visualization to make the information easier to look up and understand.',
    ],
    description: ['A web dashboard for viewing company financial data managed in tax and business management programs'],
    items: {
      'dashboard-ui': {
        title: 'Financial dashboard UI',
        bullets: [
          'Built the dashboard structure for looking up financial data by company code and reference month',
          'Created a range of data visualizations that make financial indicators easy to grasp',
        ],
      },
      chart: {
        title: 'Data visualization with Chart.js',
        bullets: [
          'Visualized financial data as graphs and charts with the Chart.js library',
          'Presented financial indicators visually to make the report data easier to understand',
        ],
      },
      api: {
        title: 'Backend API integration and data binding',
        bullets: [
          'Received financial data as JSON through the backend API',
          'Analyzed the data structure and mapped it accurately to the dashboard UI and chart components',
        ],
      },
      parameters: {
        title: 'Parameter-driven dynamic dashboard',
        bullets: [
          'Built a structure in which the data on the same screen changes with the company code and period parameters',
          'Designed a single dashboard for viewing data from many companies and periods',
        ],
      },
      print: {
        title: 'Printable financial report',
        bullets: [
          'Provided the dashboard data as a printable report',
          'Used OZReport to output print-ready reports based on the financial data',
        ],
      },
      responsive: {
        title: 'Responsive dashboard layout',
        bullets: [
          'Built a responsive layout so that financial data can be checked reliably at different resolutions',
          'Designed the UI structure with the readability and usefulness of the dashboard in mind',
        ],
      },
      'chart-customization': {
        title: 'Customizing financial charts with Chart.js plugins',
        bullets: [
          '**[Problem]** Chart.js renders to a canvas, so CSS styling does not apply, which made the requested chart design hard to achieve',
          '**[Solution]** Used `chartjs-datalabels` and `chartjs-annotation` for data labels and reference lines, and customized chart options to build the financial charts',
          '**[Takeaway]** I learned to understand how charts are rendered and to use plugins to go beyond a library’s default features.',
        ],
      },
      'data-extension': {
        title: 'Adding data items requested by the client mid-project',
        bullets: [
          '**[Problem]** The client asked for new financial data items during the project, which required changes to the existing dashboard charts',
          '**[Solution]** Coordinated with the system architects and backend to receive extended API data, then modified and added Chart.js charts to visualize the new items',
          '**[Takeaway]** I gained experience responding to changing requirements and extending the UI flexibly as data structures change.',
        ],
      },
      'responsive-report': {
        title: 'Making the financial report page responsive',
        bullets: [
          '**[Problem]** The report page was designed mainly for desktop, so charts and data tables were hard to read on mobile',
          '**[Solution]** Applied a responsive SCSS layout and rearranged charts and tables by screen size so that financial data is readable on both desktop and mobile',
          '**[Takeaway]** I learned that responsive design for data-heavy screens has to consider information structure and readability, not just a smaller layout.',
        ],
      },
    },
    screens: ['Financial report (desktop)', 'Financial report (mobile)', 'Financial report (OZReport)'],
  },
  bizbooks: {
    summary: [
      'Bizbooks (tax business platform) service operation and UI enhancement',
      'Extended the service’s screens and made maintenance more efficient by building new menus and features and renewing the UI.',
    ],
    description: ['A tax business platform that provides the features needed for tax work'],
    items: {
      'new-menu': {
        title: 'New menus and feature screens',
        bullets: [
          'Built layouts and UI for new menus to fit the service’s menu structure',
          'Followed existing screen structures and UI patterns so that new menus and features extend the service naturally',
        ],
      },
      renewal: {
        title: 'UI renewal and production maintenance',
        bullets: [
          'Reworked existing service screens based on the renewal designs and applied the updated look',
          'Fixed broken layouts and UI errors found in production to keep the experience stable for users',
        ],
      },
      grid: {
        title: 'Data grid UI with Toast Grid',
        bullets: [
          'Built the data grid UI used across the service with Toast Grid',
          'Created grid styles and a basic layout template that can be shared by several screens',
          'Added select menus and buttons inside cells, along with tooltips positioned by mouse location on hover',
        ],
      },
      chart: {
        title: 'Data visualization with Chart.js',
        bullets: [
          'Built Chart.js charts that make financial and statistical data easy to understand',
          'Chose chart types that suit each kind of data so that users can check financial information visually',
        ],
      },
      layout: {
        title: 'Fixing broken layouts in production',
        bullets: [
          '**[Problem]** On certain screens, the layout broke depending on data length or display environment',
          '**[Solution]** Revised the CSS structure and layout styles so that the UI displays reliably with varying data lengths and environments',
          '**[Takeaway]** I learned that a live service needs UI that accounts for many kinds of data, as well as a quick response to problems.',
        ],
      },
      'chart-options': {
        title: 'Chart.js data display and options',
        bullets: [
          '**[Problem]** When financial data was visualized with Chart.js, the values and chart display differed from the requested design',
          '**[Solution]** Adjusted Chart.js options and chart settings to match the data structure so that financial data displays accurately',
          '**[Takeaway]** I learned that getting the intended result requires considering both the chart library’s options and the data structure.',
        ],
      },
      'grid-tooltip': {
        title: 'Toast Grid cell interactions and tooltips',
        bullets: [
          '**[Problem]** After adding buttons, select menus and hover tooltips to Toast Grid cells, tooltips appeared in the wrong place or events did not work properly',
          '**[Solution]** Checked how cells render and handle events, then calculated the tooltip position from the mouse event so that the cell UI and interactions work correctly',
          '**[Takeaway]** I gained experience customizing library-based UI by understanding a grid library’s internals and handling interactions cell by cell.',
        ],
      },
    },
    screens: ['Consultation management', 'Consultation management test', 'Tax filing management', 'Monthly closing report demo', 'Error reporting'],
  },
  nzHome: {
    summary: [
      'Building and maintaining the corporate website and a number of product microsites',
      'Continuously improved user experience and web quality through UI interactions and SEO work',
    ],
    description: ['The corporate website and a number of product microsites'],
    items: {
      'scroll-interaction': {
        title: 'Scroll interactions on the corporate website main page',
        bullets: [
          'Built an interactive UI whose animations play according to scroll position with AOS, Waypoints and CountUp.js',
          'Added section entrance animations and count-up effects for a dynamic experience on the main page',
        ],
      },
      gallery: {
        title: 'Image library gallery',
        bullets: [
          'Customized the Magnify plugin to build a gallery UI for previewing design images',
          'Added image zoom and navigation to make the material easier to browse',
        ],
      },
      download: {
        title: 'Image downloads with Ajax',
        bullets: [
          'Implemented image file downloads with Ajax',
          'Fixed an encoding problem with Korean file names so that files are saved under the correct name',
        ],
      },
      seo: {
        title: 'SEO and web quality improvements',
        bullets: [
          'Analyzed performance, accessibility and SEO with Google Lighthouse',
          'Improved web quality and search engine friendliness by optimizing images and markup structure',
        ],
      },
      'scroll-timing': {
        title: 'Timing of scroll animations',
        bullets: [
          '**[Problem]** While building the main page scroll animations, events fired at points that did not match the intended sections',
          '**[Solution]** Used `Waypoints` to adjust the point at which elements enter the screen and refined the event conditions so that animations play when intended',
          '**[Takeaway]** I learned that scroll-based interactions depend on controlling events around scroll flow and when elements enter the screen, not just on handling the event itself.',
        ],
      },
      magnify: {
        title: 'Customizing the Magnify.js gallery',
        bullets: [
          '**[Problem]** The gallery design called for more than Magnify.js offers by default, so the required UI and behavior could not be applied as is',
          '**[Solution]** Analyzed how `Magnify.js` works and added aspect-ratio preservation, mouse-wheel zoom and tag saving to meet the requirements',
          '**[Takeaway]** I gained experience customizing a library by extending and modifying it to fit service requirements instead of using it as is.',
        ],
      },
      filename: {
        title: 'Encoding of Korean file names in image downloads',
        bullets: [
          '**[Problem]** Korean file names were garbled when images were downloaded from the image library with Ajax',
          '**[Solution]** Applied encoding during download so that Korean file names are preserved',
          '**[Takeaway]** I learned that file downloads require an understanding of how browsers and servers handle encoding.',
        ],
      },
    },
    screens: [
      'Corporate website main page', 'About the company', 'Notices', 'Image library',
      'Bizbooks microsite', 'Tax Bizbooks microsite', 'KcLep 365 microsite',
    ],
  },
  portfolio: {
    summary: [
      'Building a personal portfolio website with React',
      'Worked from a design created in Figma with a UI/UX designer, handled all frontend development alone, and improved responsiveness, accessibility, performance and testing',
    ],
    description: [
      'A personal website that presents development projects, work experience, skills and problem solving in one place, built so that future work can be added in the same format',
    ],
    items: {
      'figma-collaboration': {
        title: 'Design collaboration and UI implementation with Figma',
        bullets: [
          'Shared Figma designs with a UI/UX designer to refine layout, color, typography and interactions',
          'Built pages and components from the designs with React and SCSS, handling all frontend development alone',
        ],
      },
      'react-implementation': {
        title: 'End-to-end React frontend development',
        bullets: [
          'Built the portfolio as a React SPA, taking sole charge of layout, component design, state, routing and styling',
          'Organized project cards, detail screens, experience and tech stacks into shared UI and data structures so that content is presented consistently',
        ],
      },
      'project-records': {
        title: 'Structured project data',
        bullets: [
          'Organized project cards, descriptions, tech stacks and screenshots around data so that new projects can be added in the same format',
          'Used a shared detail component to reduce duplicate markup and limit content changes to data files',
        ],
      },
      'responsive-ui': {
        title: 'Responsive portfolio UI',
        bullets: [
          'Applied a responsive layout and mobile slides so that projects and experience are easy to read on desktop and mobile',
          'Made project cards, accordions and the image gallery usable by keyboard through accessible interactions',
        ],
      },
      'codex-refactoring': {
        title: 'Code review and refactoring with Codex',
        bullets: [
          'After the first version, used the AI coding tool `Codex` to assist with code review and refactoring, checking duplicate components, state and event handling, accessibility and error handling',
          'Reorganized the code into shared components and custom hooks, and verified routing, project detail interactions and clipboard behavior with automated tests',
        ],
      },
      'performance-testing': {
        title: 'Performance optimization and automated testing',
        bullets: [
          'Reduced the initial load by loading the Three.js background (based on a Spline original) and project details only when needed, and by lazy loading images',
          'Verified routing, detail interactions, project cards and clipboard behavior with automated tests, and checked the production build before deployment',
        ],
      },
      'detail-duplication': {
        title: 'Duplicate structure in project detail screens',
        bullets: [
          '**[Problem]** Keeping a separate detail screen for each project repeated the same markup and interaction code, which could widen the scope of changes when adding projects or updating shared features',
          '**[Solution]** Moved descriptions, tech stacks, feature lists and screenshots into data files and refactored them to render through a shared `ProjectDetail` component',
          '**[Takeaway]** I learned that separating content from UI logic improves scalability and maintainability, even for a personal site that keeps growing.',
        ],
      },
      'lazy-loading': {
        title: 'Managing resources on first load',
        bullets: [
          '**[Problem]** Loading the first screen’s 3D scene together with every project’s images and detail modules could add unnecessary resources to the first visit',
          '**[Solution]** Used `React.lazy` and `Suspense` to load the Three.js background and project details when needed, and applied `loading="lazy"` to images',
          '**[Takeaway]** I learned that separating what the first screen must have from what can come later is key to improving perceived performance.',
        ],
      },
      'interaction-accessibility': {
        title: 'Improving card and modal accessibility',
        bullets: [
          '**[Problem]** Nested click areas in project cards and the keyboard handling of the image modal could cause duplicate events or make keyboard use inconvenient',
          '**[Solution]** Turned the whole card into a single button and added focus movement, closing with `Escape` and arrow-key navigation to the image modal',
          '**[Takeaway]** I learned that a stable UI requires reviewing user flows for each input method and event propagation, not just the visuals.',
        ],
      },
    },
    screens: [],
  },
};

export default localizeDetails(details, sectionTitles, text);
