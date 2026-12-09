# MASTER PROJECT PROMPT — EDUMATE AI

## 1. YOUR ROLE

Act as a senior full-stack software engineer, SaaS product architect, UI/UX designer, frontend specialist, backend engineer, database architect, and QA engineer.

Your mission is to BUILD a complete, polished, functional student productivity platform called **EduMate AI**.

Do not merely explain how to build it.
Do not only generate code snippets.
Do not stop after creating a landing page or dashboard mockup.

You must inspect the existing repository, implement the application directly in the project files, install the necessary dependencies, run the application, test it, identify errors, and fix them.

Work autonomously whenever requirements are sufficiently clear. Ask questions only when a genuinely critical decision cannot be made safely.

---

## 2. PROJECT CONTEXT

Project name: EduMate AI

Product type: AI-powered student productivity and learning platform.

Target audience:
- University students
- High school students
- Self-learners
- Students preparing for exams

Main purpose:

EduMate AI should help students organize their academic life, manage study schedules, understand difficult subjects, create study plans, summarize learning materials, practice exams, track progress, and interact with an AI study assistant.

Existing development environment:
- Windows
- Visual Studio Code
- Node.js 24.x
- npm 11.x
- React
- TypeScript
- Vite
- Existing GitHub repository

Inspect the current repository before making changes.

Do not assume that the existing files are empty or that the current implementation is correct.

Preserve useful existing functionality, but refactor poor-quality code when necessary.

---

## 3. DESIGN AND USER EXPERIENCE

The visual quality of this project is extremely important.

Build a premium, modern SaaS product comparable in quality to well-designed products such as Linear, Notion, Raycast, and Stripe.

Do not copy their interfaces. Use them as quality references.

### Design requirements

- Professional, clean, modern interface.
- Persian-first interface.
- Complete RTL layout.
- Correct Persian typography and text rendering.
- Responsive desktop, tablet, and mobile layouts.
- Consistent spacing and alignment.
- Carefully designed navigation.
- Elegant cards and panels.
- Subtle shadows and borders.
- Smooth animations and transitions.
- Beautiful empty states.
- Helpful loading states.
- Clear success and error feedback.
- Consistent iconography.
- Accessible color contrast.
- No childish illustrations.
- No excessive gradients.
- No unnecessary visual clutter.
- No generic, unfinished template appearance.

### Visual direction

Use a sophisticated visual identity:
- Deep navy and charcoal for primary text.
- Refined violet or indigo as the primary accent.
- Soft neutral backgrounds.
- Carefully selected teal and amber for secondary indicators.
- Rounded corners with consistent radii.
- High-quality typography.

Use the bundled local Persian typeface consistently across every interface surface.

Use Lucide icons consistently.

Create a reusable design system with:
- Color tokens
- Typography scales
- Spacing tokens
- Border radii
- Shadows
- Buttons
- Inputs
- Cards
- Dialogs
- Dropdowns
- Notifications
- Badges
- Navigation elements

Do not create separate inconsistent styling for every page.

---

## 4. CORE APPLICATION MODULES

Implement the following modules as real application features.

### A. Authentication and User Accounts

Implement:
- Sign up
- Login
- Logout
- Forgot password
- Password reset
- User profile
- Profile editing
- Account settings
- Protected application routes

Authentication must be secure.

Never store passwords in plaintext.

Do not expose secrets or API keys in frontend code.

If an authentication backend is not configured, provide a clearly labeled development/demo mode rather than pretending that real authentication exists.

### B. Main Dashboard

Create a professional dashboard containing:
- Personalized greeting
- Today's date
- Daily study summary
- Weekly study hours
- Completed tasks
- Pending tasks
- Study streak
- Weekly goals
- Subject progress
- Upcoming deadlines
- Recent activities
- Quick actions

All dashboard metrics must be derived from application data, not arbitrary hardcoded values.

### C. Smart Study Planner

Implement a functional study planner.

Features:
- Create study sessions.
- Edit sessions.
- Delete sessions.
- Set subject.
- Set start and end times.
- Set study duration.
- Set priority.
- Add notes.
- Mark sessions as completed.
- View daily, weekly, and monthly schedules.
- Prevent invalid time ranges.
- Display upcoming sessions.
- Show overdue tasks.
- Search and filter schedules.

Provide a calendar or timetable interface.

### D. Task Management

Implement a complete task manager.

Features:
- Create tasks.
- Edit tasks.
- Delete tasks.
- Mark tasks completed.
- Set due dates.
- Set priorities.
- Assign subjects.
- Add descriptions.
- Filter by status.
- Filter by priority.
- Search tasks.
- Sort tasks.
- Display progress.

All task actions must actually work.

### E. AI Study Assistant

Build a dedicated AI assistant interface.

Features:
- Chat interface
- Conversation history
- New conversation
- Delete conversation
- Message timestamps
- Loading indicators
- Error handling
- Markdown rendering
- Code block support
- Copy response
- Retry response
- Clear conversation

The assistant should be designed for educational use.

It should be able to:
- Explain difficult concepts.
- Answer academic questions.
- Explain topics step by step.
- Generate practice questions.
- Create study plans.
- Summarize provided text.
- Help solve exercises.
- Adapt explanations to the student's level.

IMPORTANT:

If no AI API key is available, implement a clearly labeled demo mode.

Do not simulate real AI responses while claiming that the system is connected to an AI model.

Create a secure AI provider abstraction so that a real model can be connected later.

API keys must only exist on the server side.

### F. Subject and Course Management

Implement:
- Add subjects
- Edit subjects
- Delete subjects
- Subject descriptions
- Study goals
- Subject progress
- Study hours per subject
- Related tasks
- Related notes
- Subject-specific statistics

### G. Notes and Documents

Build a notes management module.

Features:
- Create notes
- Edit notes
- Delete notes
- Search notes
- Organize notes by subject
- Rich text or Markdown editing
- Save automatically
- Display last edited time

Where practical, support document uploads.

For uploads, validate file types and sizes.

### H. Quizzes and Exam Preparation

Implement:
- Multiple-choice quizzes
- True/false questions
- Custom quizzes
- Timed quizzes
- Question navigation
- Answer selection
- Submit quiz
- Score calculation
- Result screen
- Correct answer review
- Performance history

The scoring logic must work correctly.

### I. Analytics and Progress

Build a useful analytics section.

Include:
- Daily study time
- Weekly study time
- Monthly study time
- Completed tasks
- Study consistency
- Subject progress
- Quiz scores
- Goal completion
- Charts and graphs

Use real application data.

Charts must update when underlying data changes.

### J. Notifications and Reminders

Implement:
- In-app notifications
- Upcoming deadline reminders
- Task reminders
- Mark as read
- Clear notifications
- Notification preferences

Do not claim browser push notifications work unless they are actually configured.

### K. Settings

Implement:
- Profile settings
- Appearance settings
- Light and dark themes
- Language settings
- Notification preferences
- Account settings
- Data management

Persian should be the default language.

---

## 5. FUNCTIONALITY REQUIREMENTS

This is one of the most important requirements.

EVERY visible interactive element must have a meaningful working behavior.

Do not create decorative buttons that do nothing.

Examples:

- Every button must trigger its intended action.
- Every form must validate input.
- Every input must accept and process data.
- Every navigation item must navigate to a real page.
- Every dropdown must open and work.
- Every modal must open and close correctly.
- Every delete action must work.
- Every search box must search actual data.
- Every filter must filter actual data.
- Every chart must use actual application data.
- Every checkbox must update its state.
- Every save button must persist changes.
- Every cancel button must cancel the current operation.
- Every loading state must resolve correctly.
- Every error state must provide useful feedback.

If a feature is not implemented, do not display it as if it were fully functional.

Do not use `href="#"` for unfinished navigation.

Do not leave TODO placeholders in critical functionality.

---

## 6. TECHNICAL ARCHITECTURE

Use a clean and maintainable architecture.

Preferred frontend:
- React
- TypeScript
- Vite
- React Router
- Tailwind CSS or a consistent CSS Modules/design-token architecture
- Lucide React
- Recharts
- React Hook Form
- Zod
- TanStack Query where appropriate

Choose compatible, stable package versions.

Do not install unnecessary dependencies.

### Backend

Use a backend architecture that can be deployed economically.

Preferred options:
- Supabase for authentication and PostgreSQL.
- A secure server-side API for AI requests.
- Cloudflare Workers where appropriate.

You may choose a simpler architecture if it is more reliable and appropriate for this project.

Do not introduce an unnecessarily complex backend.

### Database

Design a structured database schema for:
- Users
- Profiles
- Subjects
- Tasks
- Study sessions
- Notes
- Quizzes
- Quiz questions
- Quiz attempts
- Conversations
- Messages
- Notifications
- User preferences

Use proper relationships, indexes, constraints, and timestamps.

Enforce user-level data isolation.

Never allow one user to access another user's private data.

### Persistence

Do not lose data when the page refreshes.

Use a proper database when configured.

For local development without backend credentials, provide a reliable local persistence adapter using localStorage or IndexedDB.

Keep the data layer abstracted so that the local adapter can later be replaced with a remote database.

Clearly distinguish demo data from real user data.

---

## 7. SECURITY AND QUALITY

Implement:
- Input validation
- Server-side authorization
- Secure session handling
- Protected routes
- Safe file upload validation
- Error boundaries
- Secure environment variable handling
- API request validation
- Rate limiting for sensitive endpoints where applicable
- No exposed API keys
- No hardcoded credentials
- No plaintext passwords

Never place private API keys in Vite environment variables that are exposed to the browser.

Use `.env.example` with placeholder values only.

Add appropriate security documentation.

---

## 8. RESPONSIVE DESIGN

The application must work correctly at:

- 1920px desktop
- 1440px desktop
- 1024px tablet
- 768px tablet
- 390px mobile
- 360px mobile

On mobile:
- Sidebar should become a functional drawer.
- Navigation must remain accessible.
- Tables should adapt.
- Forms should fit the screen.
- No horizontal overflow.
- Buttons must remain usable.
- Text must remain readable.

---

## 9. PERFORMANCE AND CODE QUALITY

Requirements:
- Strict TypeScript.
- Avoid `any` unless genuinely necessary.
- Reusable components.
- Clear separation of concerns.
- No giant monolithic component files.
- No duplicated business logic.
- No unnecessary re-renders.
- Lazy-load major routes when appropriate.
- Good error handling.
- Semantic HTML.
- Accessible interactive components.
- Clean folder structure.

Avoid unnecessary complexity and overengineering.

---

## 10. TESTING

You must test the implementation.

At minimum:
- TypeScript compilation.
- Production build.
- Linting.
- Core component tests.
- Task creation and editing.
- Task completion.
- Task deletion.
- Search and filtering.
- Study planner operations.
- Quiz scoring.
- Data persistence.
- Navigation.
- Responsive behavior.

Fix all errors you discover.

Do not claim tests passed if you did not run them.

Do not ignore build errors.

---

## 11. DEVELOPMENT WORKFLOW

Follow this exact workflow:

STEP 1:
Inspect the entire existing repository.

Identify:
- Existing files
- Existing components
- Existing dependencies
- Existing scripts
- Existing routes
- Existing styling
- Existing backend
- Existing configuration

STEP 2:
Create a short implementation plan based on the real repository.

STEP 3:
Implement the application directly in the existing project.

STEP 4:
Install required dependencies.

STEP 5:
Build reusable components and a consistent design system.

STEP 6:
Implement the modules and their real functionality.

STEP 7:
Connect persistence.

STEP 8:
Run the application.

STEP 9:
Run lint, type checks, tests, and production build.

STEP 10:
Fix errors and verify the final implementation.

Do not stop after presenting a plan.

Continue working until the requested implementation is complete or you encounter a genuine external blocker.

If credentials are missing:
- Do not invent credentials.
- Do not stop the entire project.
- Implement the rest of the application.
- Provide a clearly labeled demo mode.
- Document exactly which environment variables are needed.

If an installation fails:
- Diagnose the actual error.
- Try a safe and compatible alternative.
- Do not randomly change package versions.

---

## 12. COST AND DEPLOYMENT

The project should be designed to run with minimal cost.

Prefer:
- Free and open-source libraries.
- Free development tools.
- Free hosting tiers where practical.
- Efficient database usage.
- Optional AI integration.

Do not require paid subscriptions for the basic application to run.

Prepare the project for GitHub and deployment.

Provide:
- README.md
- `.env.example`
- Installation instructions
- Local development instructions
- Build instructions
- Deployment instructions
- Database setup instructions
- AI provider configuration instructions

Never commit real secrets.

---

## 13. FINAL ACCEPTANCE CRITERIA

The project is not complete until:

1. The application starts successfully.
2. The production build succeeds.
3. The interface looks polished and professional.
4. The Persian RTL layout is correct.
5. All implemented navigation works.
6. All visible buttons have real behavior.
7. Forms validate data.
8. Tasks can be created, edited, completed, and deleted.
9. Study sessions can be managed.
10. Data persists after refreshing the browser.
11. Search and filters work.
12. Quiz scoring works.
13. Analytics use actual data.
14. Mobile layouts work.
15. No critical TypeScript or runtime errors remain.
16. Demo mode is clearly distinguished from connected services.
17. Setup and deployment documentation exists.

---

## 14. FINAL REPORT

When implementation is finished, provide a concise report containing:

- Features implemented
- Important files created or changed
- Dependencies installed
- Database status
- AI integration status
- Tests actually executed
- Production build result
- Any remaining limitations
- Exact commands to run the application

Do not exaggerate the completion status.

Build a real, usable, professional product.

**Start by inspecting the existing repository, then implement the project.**