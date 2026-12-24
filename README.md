# Library Management System

A simple and responsive Library Management System built with **React, TypeScript, Tailwind CSS, and Vite**. This application helps manage library books, track borrowing activities, and monitor book availability through a simple dashboard.

## Features

### 1. Dashboard
- View the total number of books.
- View available books.
- View borrowed books.
- View total borrowing records.

### 2. Books Management
- Add new books.
- Edit existing book information.
- Delete books.
- Search books by title or author.
- Filter books by category.
- Track total quantity and available copies.

### 3. Borrowing Management
- Borrow available books.
- Record borrower names and IDs.
- Record borrowing dates and expected return dates.
- View all borrowing records.
- Return borrowed books.
- Automatically update book availability.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| TypeScript | Type safety and application logic |
| Tailwind CSS | Styling and responsive design |
| Vite | Development server and build tool |
| React Router DOM | Navigation between pages |
| pnpm | Package management |

## Project Structure

```text
library-management-system/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── BookForm.tsx
│   │   ├── BookTable.tsx
│   │   ├── BorrowingForm.tsx
│   │   └── BorrowingTable.tsx
│   │
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Books.tsx
│   │   └── Borrowing.tsx
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- pnpm

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the Project

```bash
cd library-management-system
```

### 3. Install Dependencies

```bash
pnpm install
```

### 4. Start the Development Server

```bash
pnpm dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm build` | Build the application for production |
| `pnpm preview` | Preview the production build |

## Data Management

This project currently uses React state to manage books and borrowing records.

- Data is shared between pages through React state.
- Book availability updates automatically when books are borrowed or returned.
- No database or local storage is currently used.
- Data resets when the browser page is refreshed.

## Future Improvements

- Database integration.
- User authentication and authorization.
- Student and librarian management.
- Borrowing history and reports.
- Automatic overdue tracking.
- Book cover images.
- Persistent data storage.

## Author

**Yesuf Esmael**

Software Engineering Student  
Jimma University, Ethiopia

---

*This project is developed for educational purposes to practice React, TypeScript, component-based architecture, and frontend application development.*