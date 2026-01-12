# Quick Start Guide - Chess App Setup

## ✅ **WHAT'S WORKING:**
- Authentication system (signup/login)
- Database connection setup
- Frontend UI and routing
- Socket.IO setup for real-time moves
- Game creation logic

## ❌ **WHAT'S NOT WORKING YET:**

### 1. Database Schema Missing Columns
The `games` table needs the `is_ai_game` column and `moves` table doesn't exist.

### 2. No Database Running
MySQL server must be running with the `chess_schema` database created.

---

## 🚀 **COMPLETE SETUP INSTRUCTIONS:**

### Prerequisites
- Node.js installed
- MySQL installed and running
- MySQL credentials: 
  - User: `root`
  - Password: `Rutik@8857`

### Step 1: Create Database & Tables

```bash
# Open MySQL command line or MySQL Workbench
mysql -u root -p

# Enter password: Rutik@8857

# Then run:
CREATE DATABASE IF NOT EXISTS chess_schema;
USE chess_schema;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create games table
CREATE TABLE IF NOT EXISTS games (
  id VARCHAR(36) PRIMARY KEY,
  white_player_id INT,
  black_player_id INT,
  winner_id INT,
  status ENUM('pending', 'active', 'completed') DEFAULT 'pending',
  is_ai_game BOOLEAN DEFAULT FALSE,
  start_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  end_time TIMESTAMP NULL,
  FOREIGN KEY (white_player_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (black_player_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (winner_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Create moves table
CREATE TABLE IF NOT EXISTS moves (
  id INT AUTO_INCREMENT PRIMARY KEY,
  game_id VARCHAR(36) NOT NULL,
  move_number INT NOT NULL,
  piece VARCHAR(2),
  from_square VARCHAR(2),
  to_square VARCHAR(2),
  fen_after_move TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (game_id) REFERENCES games(id) ON DELETE CASCADE
);

CREATE INDEX idx_games_white_player ON games(white_player_id);
CREATE INDEX idx_games_black_player ON games(black_player_id);
CREATE INDEX idx_moves_game ON moves(game_id);
```

### Step 2: Install Backend Dependencies

```bash
cd c:\Users\Admin\Desktop\chess-app\backend
npm install
```

### Step 3: Install Frontend Dependencies

```bash
cd c:\Users\Admin\Desktop\chess-app\frontend
npm install
```

### Step 4: Start Backend Server

```bash
cd c:\Users\Admin\Desktop\chess-app\backend
npm start
```

**Expected output:**
```
✅ Connected to MySQL database: chess_schema
🚀 Backend server running on http://localhost:3001
```

### Step 5: Start Frontend Server (in a new terminal)

```bash
cd c:\Users\Admin\Desktop\chess-app\frontend
npm run dev
```

**Expected output:**
```
> next dev
ready - started server on 0.0.0.0:3000
```

### Step 6: Open Application

Go to: **http://localhost:3000**

---

## 🧪 **TESTING THE APP:**

1. **Sign Up**
   - Click "Sign Up"
   - Enter username, email, password
   - Click "Sign Up"

2. **Login**
   - Redirect to login page
   - Enter email and password
   - Click "Log In"

3. **Create Game**
   - Dashboard should load
   - Click "Play with a Friend"
   - You should be directed to game page

4. **Play Chess**
   - Click and drag pieces to move
   - The board should update if working properly

---

## 🐛 **TROUBLESHOOTING:**

### Error: "Cannot GET /api/mygames"
- Backend server is not running
- Check if port 3001 is available
- Run: `cd backend && npm start`

### Error: "ECONNREFUSED 127.0.0.1:3306"
- MySQL server is not running
- Start MySQL service:
  - **Windows:** Start → Services → MySQL → Right-click → Start
  - **Or use:** `services.msc` and search for MySQL

### Error: "Unknown database 'chess_schema'"
- Database not created
- Run the CREATE DATABASE SQL command above

### Error: "Access denied for user 'root'@'localhost'"
- Wrong password in .env file
- Update: `backend/.env` with correct MySQL password

### Error: "Module not found: socket.io"
- Dependencies not installed
- Run: `cd backend && npm install`

### Port Already in Use
- Change in `.env` or kill process using the port

---

## 📝 **FILES STATUS:**

| File | Status | Issue |
|------|--------|-------|
| backend/server.js | ✅ Fixed | Added resign handler |
| backend/models/db.js | ✅ Fixed | Added error validation |
| backend/.env | ✅ OK | Credentials configured |
| frontend/.env.local | ✅ OK | API URLs correct |
| Database Schema | ❌ MUST CREATE | Run SQL above |
| frontend/package.json | ✅ OK | All deps listed |
| backend/package.json | ✅ OK | All deps listed |

---

## 🎮 **NEXT FEATURES TO ADD:**

1. AI opponent using Stockfish
2. Game history and statistics
3. User profiles
4. Real multiplayer matchmaking
5. Time controls (rapid, blitz, bullet)

---

**Run these 2 commands in separate terminals to start:**

Terminal 1:
```bash
cd c:\Users\Admin\Desktop\chess-app\backend && npm start
```

Terminal 2:
```bash
cd c:\Users\Admin\Desktop\chess-app\frontend && npm run dev
```

Then visit: **http://localhost:3000** ✅
