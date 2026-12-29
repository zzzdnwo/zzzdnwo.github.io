const pages = { portfolio: 'Portfolio', resume: 'Resume' };
export const getTitle = (job, page) => `Shin Woo Jae | ${job} ${pages[page]}`;

export const descriptions = {
  frontendEn: 'Frontend work by Shin Woo Jae, including manual search, state management, API integration and data visualization built with React and TypeScript.',
};
export const getResumeDescription = job => `Resume of Shin Woo Jae, ${job}. See skills, career history, and the role and results for each project.`;
export const imageAlt = 'Shin Woo Jae portfolio cover image';
export const ogLocale = 'en_US';
export const noscript = 'Please enable JavaScript in your browser to view this portfolio.';
