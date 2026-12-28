# Library Management System

A library management application built with React, TypeScript, Tailwind CSS, Vite, PHP, and MySQL.

## Requirements

- Windows with XAMPP (Apache and MySQL)
- PHP 8+ with PDO MySQL enabled
- Node.js 20.19+ or 22.12+
- pnpm

## Project structure

```text
libraryMgtSystem/
├── backend/       # PHP JSON API
├── database/      # MySQL schema
├── frontend/      # React + TypeScript + Vite application
└── README.md
```

## 1. Install the database

1. Start Apache and MySQL from XAMPP Control Panel.
2. Open `http://localhost/phpmyadmin`.
3. Select **Import** and import `database/library_management.sql`.
4. The script creates the `library_management` database and its `books` and `borrowings` tables.

If you already have data in the database, back it up before importing or changing the schema. The SQL file uses `CREATE TABLE IF NOT EXISTS` and does not replace existing tables.

## 2. Configure the backend

Place the project folder at:

```text
C:\xampp\htdocs\libraryMgtSystem
```

Check `backend/config/database.php`. The default local XAMPP settings are:

- Host: `localhost`
- Database: `library_management`
- Username: `root`
- Password: empty

Change these values if your MySQL configuration is different. Do not use an empty root password in a public deployment.

Test the API by opening:

```text
http://localhost/libraryMgtSystem/backend/
```

You should receive a JSON response saying the API is running.

## 3. Install and run the frontend

Open a terminal in the project root and run:

```bash
pnpm install
pnpm dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

The frontend API URL defaults to:

```text
http://localhost/libraryMgtSystem/backend
```

To change it, copy `frontend/.env.example` to `frontend/.env` and update `VITE_API_BASE_URL`. Restart Vite after changing environment variables.

## 4. Available commands

From the project root:

```bash
pnpm dev
pnpm build
pnpm lint
```

The frontend commands are also available from `frontend/` after installing its dependencies:

```bash
pnpm dev
pnpm build
pnpm lint
```

## Main functionality

- Register, search, update, and delete books.
- Borrow available book copies.
- Return borrowed books.
- Track overdue borrowings.
- View dashboard statistics and recent borrowing activity.
- Prevent deletion of books with borrowing history.

## Important notes

- The application currently has no user authentication or role-based access control. Keep it on a trusted local development environment until authentication and server-side authorization are added.
- The API currently allows the Vite development origin `http://localhost:5173`. Configure an explicit production origin before deployment.
- Back up the MySQL database regularly.
- Dashboard `Total Copies` counts physical copies (`SUM(quantity)`), not distinct book titles.
