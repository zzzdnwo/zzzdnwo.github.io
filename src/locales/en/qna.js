const qnaList = [
  {
    id: 2,
    question: 'Q. What matters most to you in the way you work?',
    answer: (
      <>
        Clear communication matters most to me when I work with others.<br />
        On one project, gaps between the planning intent and the way the design was interpreted led to repeated revisions. Since then, I have made a habit of <strong>discussing technical constraints and implementation options together</strong> from the earliest stage.<br />
        <br />
        When I build a screen, I also try to <strong>structure it with future features and maintenance in mind</strong>.<br />
        I have seen in production how a small structural difference can decide how hard a service is to maintain, so I care about delivering work that keeps running reliably.
      </>
    ),
  },
  {
    id: 3,
    question: 'Q. What kind of developer do you want to become?',
    answer: (
      <>
        I want to be <strong>a developer who understands structure and data flow and can extend a product reliably</strong>.<br />
        On React-based renewal projects, I separated responsibilities by component and worked out structures that could be reused. I also expanded my frontend work by implementing API communication and state management myself.<br />
        <br />
        From here, I want to balance visual quality, performance and maintainability, and grow into <strong>a developer who raises both development efficiency and code quality</strong>.
      </>
    ),
  },
  {
    id: 'ai-coding',
    question: 'Q. How do you use AI in development and service operation?',
    answer: (
      <>
        While developing and operating commercial services, I have used <strong>Claude Code, Codex and Copilot</strong> to reduce the time spent on repetitive work.<br />
        When I change an existing feature, I review the related code with AI and check for myself how the suggested changes affect that feature.<br /><br />
        For this portfolio, I <strong>reviewed and refactored the code with Codex</strong>.<br />
        I merged the detail screens that used to be managed separately for each project into one shared component, so a layout change now needs an edit in only one place.<br />
        After refactoring, I used automated tests to confirm that the main features still worked as before.
      </>
    ),
  },
];

export default qnaList;
