# Job Application Tracker

<p align="center">
  <strong>A responsive React application for organizing, tracking, and analyzing job applications.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white" alt="React 19.3.1" />
  <img src="https://img.shields.io/badge/Vite-8.4.4-646CFF?logo=vite&logoColor=white" alt="Vite 8.4.4" />
  <img src="https://img.shields.io/badge/Bootstrap-5.3.9-7952B3?logo=bootstrap&logoColor=white" alt="Bootstrap 5.3.9" />
  <img src="https://img.shields.io/badge/Vitest-5.1.2-6E9F18?logo=vitest&logoColor=white" alt="Vitest 5.1.2" />
  <img src="https://img.shields.io/badge/Storage-LocalStorage-orange" alt="Browser LocalStorage" />
</p>

---

## 📌 Project Overview

**Job Application Tracker** is a frontend-only React application that helps job seekers manage every stage of their application process in one place.

The project provides a dashboard, application pipeline, advanced search and filters, application details, follow-up reminders, CSV/JSON data exchange, and light/dark themes. All application data is stored locally in the user's browser through `LocalStorage`.

The application is designed as a practical portfolio project that demonstrates React component architecture, routing, controlled forms, immutable state updates, browser storage, utility-based data handling, responsive UI design, and automated testing.

---

## 🎯 Main Purpose

The main purpose of this project is to replace scattered spreadsheets, browser tabs, notes, and reminders with a single organized application tracker.

It helps a user:

- Record where and when they applied
- Track an application's current status
- Identify overdue or upcoming follow-ups
- Review recent applications
- Measure interview and selection rates
- Search and filter a growing application history
- Export or import application records

---

## 👥 Target Audience

- **Students** preparing for internships and entry-level roles
- **Fresh graduates** applying to multiple companies
- **Career switchers** tracking applications across different industries
- **Experienced job seekers** managing a larger and more complex application pipeline
- **React learners and interview candidates** who want a portfolio project with practical CRUD and persistence features

---

## 🧩 Real-world Problem Solved

Job seekers often manage applications through spreadsheets or personal notes. This makes it difficult to:

- Remember the role and company applied to
- Track application status changes
- Identify missed follow-up dates
- Compare application outcomes
- Search through older applications
- Keep a portable copy of application records

Job Application Tracker solves this by presenting application records in a structured, searchable dashboard with status statistics and follow-up reminders.

---

## ✨ Complete Features

### Application Management

- Add a job application
- Edit an existing application
- Delete an application with confirmation
- View complete application details
- Update application status directly from the applications table
- Store company, role, location, expected salary, applied date, status, follow-up date, notes, and job description

### Dashboard

- Dynamic total application count
- Applied, shortlisted, interview, selected, and rejected counts
- Selection rate percentage
- Interview rate percentage
- Latest five applications
- Status distribution visualization using custom CSS bars
- Upcoming and overdue follow-up reminder table

### Search, Filtering, and Sorting

- Search by company name
- Search by job role
- Filter by application status
- Filter by location
- Filter by exact applied date
- Sort by newest applied date
- Sort by oldest applied date
- Sort by company name
- Clear all filters
- Filters work together

### Data Exchange

- Export all applications to CSV
- Export all applications to JSON
- Import applications from JSON
- Validate imported JSON structure and dates
- Skip duplicate IDs during import
- Display success, warning, and error notifications

### Storage and Recovery

- Persist application data in browser `LocalStorage`
- Load existing records during application startup
- Normalize older application records
- Preserve corrupted raw data
- Create an `applications.corrupted-backup` recovery copy
- Display an error toast when invalid stored data is detected
- Persist theme preference separately

### Interface and Experience

- Responsive desktop, tablet, and mobile layout
- Bootstrap 5 components and grid system
- Fixed top navigation
- Desktop sidebar and mobile slide-out sidebar
- Light and dark themes
- Status badges with different colors
- Responsive application table
- Empty states and application-not-found states
- Controlled form inputs
- Form validation
- Toast notifications

---

## 🛠️ Actual Technology Stack

### Frontend

| Technology | Verified Version | Purpose |
|---|---:|---|
| React | `19.3.1` | Functional components, JSX, hooks, and UI rendering |
| React DOM | `19.3.1` | Mounting React into the browser DOM |
| React Router DOM | `7.18.8` | Browser routing, navigation, route parameters, and links |
| Bootstrap | `5.3.9` | Responsive grid, forms, buttons, tables, alerts, and utilities |
| HTML5 | — | Application document structure |
| CSS3 | — | Custom dashboard, theme, sidebar, chart, and responsive styling |
| JavaScript ES6+ | — | Application logic, array operations, browser APIs, and modules |

### Build and Development

| Tool | Verified Version | Purpose |
|---|---:|---|
| Vite | `8.4.4` | Development server and production bundling |
| @vitejs/plugin-react | `6.3.1` | React JSX support and Fast Refresh |
| ESLint | `10.17.0` | JavaScript and React linting |
| @eslint/js | `10.0.1` | Recommended JavaScript lint rules |
| eslint-plugin-react-hooks | `7.1.1` | React Hooks lint rules |
| eslint-plugin-react-refresh | `0.5.8` | React Fast Refresh lint rules |
| globals | `17.15.0` | Browser global definitions for ESLint |

### Automated Testing

| Tool | Verified Version | Purpose |
|---|---:|---|
| Vitest | `5.1.2` | Test runner, test discovery, assertions, mocks, and coverage-ready setup |
| jsdom | `29.1.1` | Browser-like DOM environment for component tests |
| @testing-library/react | `16.3.3` | React component rendering and DOM queries |
| @testing-library/jest-dom | `8.0.0` | DOM-specific matchers |
| @testing-library/user-event | `14.6.15` | Realistic keyboard and click interactions |

### Storage

- Browser `LocalStorage`
- No backend server
- No database
- No authentication
- No cloud synchronization

---

## ⚛️ React Concepts Used

### Components and JSX

- Functional React components
- JSX-based rendering
- Reusable components such as `DashboardCard`, `Navbar`, `Sidebar`, and `Toast`

### Props and Communication

- `App` owns central application state
- Pages receive application data and callbacks through props
- Navbar and Sidebar receive UI callbacks
- Dashboard cards receive title, value, detail, and tone props

### React Hooks

- `useState` for applications, form data, filters, theme, sidebar state, and notifications
- `useEffect` for storage persistence, theme application, toast timers, and edit-form initialization
- `useMemo` for location options and filtered/sorted application results
- `useRef` for the hidden JSON file input
- `useCallback` for the stable toast callback

### Routing

- `BrowserRouter`
- `Routes`
- `Route`
- `Link`
- `NavLink`
- `useNavigate`
- `useParams`

### Forms and Events

- Controlled form inputs
- Shared `onChange` handler
- Form submission handling
- Validation error state
- Button, select, and file-input event handling

### Rendering and Array Operations

- Conditional rendering
- Empty states
- Application-not-found states
- `map()` for table rows, status cards, filters, and follow-ups
- `filter()` for search and status/location/date filtering
- `find()` for edit and details lookup
- `reduce()` for dashboard status counts
- `sort()` for application ordering

---

## 📁 Project Folder Structure

```text
job-application-tracker/
├── .gitignore
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── App.css
    ├── App.jsx
    ├── App.test.jsx
    ├── index.css
    ├── main.jsx
    ├── assets/
    ├── components/
    │   ├── DashboardCard.jsx
    │   ├── Navbar.jsx
    │   ├── Sidebar.jsx
    │   └── Toast.jsx
    ├── pages/
    │   ├── AddApplication.jsx
    │   ├── AddApplication.test.jsx
    │   ├── ApplicationDetails.jsx
    │   ├── Applications.jsx
    │   ├── Applications.test.jsx
    │   └── Dashboard.jsx
    ├── test/
    │   └── setup.js
    └── utils/
        ├── applicationData.js
        └── applicationData.test.js
```

---

## 🧭 Routing

| Route | Page |
|---|---|
| `/` | Dashboard |
| `/applications` | Applications list, search, filters, import, and export |
| `/applications/:id` | Application details |
| `/add-application` | Add application form |
| `/edit-application/:id` | Edit application form |

Unknown routes currently display the dashboard through the wildcard route.

---

## 🚀 Installation and Setup

### Prerequisites

- Node.js
- npm
- A modern browser

### 1. Clone the repository

```bash
git clone https://github.com/ShubhamFartade/react-project.git
cd react-project/job-application-tracker
```

### 2. Install dependencies

```bash
npm install
```

For a clean installation using the lock file:

```bash
npm ci
```

---

## ▶️ Run the Project

Start the Vite development server:

```bash
npm run dev
```

Open the URL printed by Vite, usually:

```text
http://localhost:5173/
```

The active port can change if that port is already in use.

---

## 🧪 Run Automated Tests

Run the complete Vitest suite:

```bash
npm test
```

The test setup uses:

- Vitest
- jsdom
- React Testing Library
- `@testing-library/user-event`
- `@testing-library/jest-dom`

### Verified Test Result

The current test suite contains:

- **4 test files**
- **15 tests**
- **15 passed**
- **0 failed**

Test coverage includes:

- Adding applications
- Editing applications
- Deleting applications
- Search
- Status filtering
- Direct status updates
- LocalStorage persistence
- Invalid LocalStorage JSON recovery
- JSON import and duplicate-ID handling
- JSON export
- CSV export
- CSV escaping

---

## 🏗️ Production Build

Create an optimized production build:

```bash
npm run build
```

The generated output is written to the `dist/` directory.

Preview the production build locally:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

The current project passes the ESLint check and the Vite production build.

---

## 📸 Screenshots

> Replace the placeholder paths below with actual screenshots from your local application.

### Dashboard

![Dashboard Placeholder](docs/screenshots/dashboard.png)

### Applications and Filters

![Applications Placeholder](docs/screenshots/applications.png)

### Add/Edit Application

![Application Form Placeholder](docs/screenshots/application-form.png)

### Application Details

![Application Details Placeholder](docs/screenshots/application-details.png)

### Dark Mode

![Dark Mode Placeholder](docs/screenshots/dark-mode.png)

---

## 💾 LocalStorage and Data Management

The project is frontend-only and stores data in the browser's `LocalStorage`.

### Application Storage Key

```text
applications
```

### Theme Storage Key

```text
job-tracker-theme
```

### Application Data Structure

```javascript
{
  id: "string",
  company: "string",
  role: "string",
  location: "string",
  salary: "string",
  status: "Applied | Shortlisted | Interview | Selected | Rejected",
  appliedDate: "YYYY-MM-DD",
  followUpDate: "YYYY-MM-DD or empty",
  notes: "string",
  jobDescription: "string",
  createdAt: "ISO timestamp"
}
```

### Data Behavior

- Application data survives browser refreshes for the same browser profile and origin.
- Existing records are normalized when older fields are missing.
- Invalid JSON is caught safely.
- Corrupted raw data is preserved in `applications.corrupted-backup`.
- The original `applications` key is not silently replaced by an empty array during recovery.
- Imported records are validated before they are added.
- Duplicate IDs are skipped during JSON import.

### Important Storage Limitation

`LocalStorage` is browser-specific. Data is not synchronized across:

- Different browsers
- Different devices
- Different browser profiles
- Different domains or origins

There is no backend database or account system in the current project.

---

## ⚠️ Current Limitations

- Data is stored only in the current browser's `LocalStorage`
- No authentication or user accounts
- No separate data for multiple users
- No backend API
- No database
- No cross-device synchronization
- No automatic email or push follow-up reminders
- No server-side validation
- No automated deployment pipeline
- No dedicated 404 page
- The wildcard route currently displays the dashboard
- No PWA/offline installation support
- The status distribution is a custom CSS visualization rather than a chart-library component

---

## 🔮 Future Enhancements

Potential improvements for a future version include:

- Add a dedicated 404 page
- Add more detailed dashboard analytics
- Add application notes history
- Add reminder notifications
- Add pagination for very large application lists
- Add optional backend and authentication if multi-user support becomes necessary
- Add database persistence for cross-device synchronization
- Add PWA support
- Add automated CI/CD workflows
- Add deployment screenshots and a live demo
- Add accessibility-focused automated tests
- Add E2E browser tests for complete user journeys

These enhancements are not implemented in the current project.

---

## 🧑‍💻 Author

**Shubham Fartade**

- GitHub: [@ShubhamFartade](https://github.com/ShubhamFartade)
- Repository: [ShubhamFartade/react-project](https://github.com/ShubhamFartade/react-project)

---

## 📄 License

No license file is currently included in the project. Add a license before publishing the repository publicly if you want to define reuse and distribution terms.
