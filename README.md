# capstone-project-practice-2

Live Announcement Board practice project using React, Express, Socket.io, and MySQL.

You can post an announcement and it will appear in other open browser tabs in real time, without refreshing the page.

This is a practice project for learning the stack. It is not the final capstone system yet.

## Tech Stack

- Frontend: React with Vite
- Backend: Express
- Real-time: Socket.io
- Database: MySQL using XAMPP

## Project Structure

```text
client/     React frontend
server/     Express and Socket.io backend
database/   SQL schema file
```

The backend is separated into config, models, controllers, routes, and sockets. The frontend is separated into api, components, hooks, and pages.

## Setup

### Prerequisites

- Node.js
- XAMPP with MySQL
- Git

### 1. Clone the repository

```powershell
git clone https://github.com/JamesMitzu/capstone-project-practice-2.git
cd capstone-project-practice-2
```

### 2. Import the database

1. Open XAMPP and start MySQL.
2. Open phpMyAdmin.
3. Check the server port at the top, for example `127.0.0.1:3306` or `127.0.0.1:3307`. Remember the number.
4. Click the Import tab.
5. Choose the `database/schema.sql` file from this project.
6. Click Go.

This will create the `capstone_db2` database and the `announcements` table.

### 3. Create the .env files

From the project root, copy the example files:

```powershell
copy server\.env.example server\.env
copy client\.env.example client\.env
```

Open `server/.env` and make sure `DB_PORT` matches the MySQL port you saw in phpMyAdmin. Change it to `3307` if that is what phpMyAdmin showed.

```text
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=
DB_NAME=capstone_db2
CLIENT_URL=http://localhost:5173
```

If your MySQL root user has a password, put it in `DB_PASS`. If not, leave it blank.

The `client/.env` file should contain:

```text
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

### 4. Install dependencies

```powershell
cd server
npm install
cd ../client
npm install
cd ..
```

### 5. Run the project

Use two terminals.

Terminal 1, backend:

```powershell
cd server
npm run dev
```

The backend should run at `http://localhost:5000`.

Terminal 2, frontend:

```powershell
cd client
npm run dev
```

The frontend should run at `http://localhost:5173`.

### 6. Test

1. Open `http://localhost:5000/api/health`. It should show `{ "status": "OK" }`.
2. Open `http://localhost:5173` in two browser tabs.
3. Post an announcement in one tab.
4. It should appear in the other tab without refreshing.

## Notes

- The real `.env` files are not committed to GitHub. Use the `.env.example` files as your guide.
- The `node_modules` folders are not committed. Run `npm install` in both `server` and `client` after cloning.
- If you change an `.env` file, restart the backend or frontend with Ctrl + C, then run `npm run dev` again.
- If you get an Access denied error, check if `DB_PORT` and `DB_PASS` in `server/.env` match your own MySQL setup.