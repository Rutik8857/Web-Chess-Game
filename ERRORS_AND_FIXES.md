# Chess App - Error Analysis & Solutions

## **CRITICAL ISSUES BLOCKING FUNCTIONALITY:**

### 1. ❌ **Database Schema Not Created**
**Problem:** The `games` table doesn't have the `is_ai_game` column that the code expects.

**Solution:** Run this SQL in your MySQL database:
```sql
-- Add missing column to games table if it doesn't exist
ALTER TABLE games ADD COLUMN is_ai_game BOOLEAN DEFAULT FALSE;

-- Create moves table if it doesn't exist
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
```

---

### 2. ❌ **Missing Resign Functionality in Backend**
**Problem:** Frontend calls `socket.emit('resignGame', ...)` but the backend doesn't handle it.

**Solution:** Add this handler to `backend/server.js`:
```javascript
socket.on('resignGame', async ({ gameId }) => {
  // Determine winner based on current turn
  const game = games[gameId];
  const winner = game.turn() === 'w' ? 'black' : 'white';
  
  // Emit game over event
  io.to(gameId).emit('gameOver', { result: 'resignation', winner });
  
  // Update database
  const winnerId = game.turn() === 'w' ? /* black player id */ : /* white player id */;
  // TODO: Update games table with winner
});
```

---

### 3. ❌ **Missing AI Move Generation**
**Problem:** Backend accepts AI games but doesn't generate AI moves.

**Solution:** AI functionality requires integrating Stockfish or chess engine. For now, the `createAIGame` is prepared but needs:
- Stockfish.js setup (already in dependencies)
- Move generation logic in socket handler

---

### 4. ⚠️  **Game Page Missing Resign Button Functionality**
**Problem:** Code references `handleResign` function but it's commented out.

**Status:** ✅ Actually included in latest code (lines 315-327 of [gameId].js)

---

### 5. ❌ **RequireAuth Component Not Implemented**
**Problem:** `components/RequireAuth.js` is referenced but doesn't exist.

**Solution:** Create the file or update `dashboard.js` to use the existing auth check with `useAuth()` hook (already done correctly).

---

## **ENVIRONMENT CONFIGURATION**

✅ **Backend `.env` is correctly set:**
```
DB_HOST=localhost
DB_USER=root           
DB_PASSWORD=Rutik@8857
DB_NAME=chess_schema
JWT_SECRET=a_very_strong_and_secret_key
```

✅ **Frontend `.env.local` is correctly set:**
```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

---

## **SETUP STEPS TO FIX EVERYTHING:**

### Step 1: Ensure Database is Ready
```bash
# Connect to MySQL and run:
mysql -u root -p
# Enter password: Rutik@8857

# Then execute:
USE chess_schema;
ALTER TABLE games ADD COLUMN is_ai_game BOOLEAN DEFAULT FALSE;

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
```

### Step 2: Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### Step 3: Run Backend Server
```bash
cd backend
npm start
# Should see: "🚀 Backend server running on http://localhost:3001"
```

### Step 4: Run Frontend Server
```bash
cd frontend
npm run dev
# Should see: "ready - started server on 0.0.0.0:3000"
```

### Step 5: Test the Application
1. Go to `http://localhost:3000`
2. Click "Sign Up" and create an account
3. Login with those credentials
4. Click "Play with a Friend" to create a game
5. Check console logs for errors

---

## **COMMON ERROR SOLUTIONS:**

**Error: "ECONNREFUSED 127.0.0.1:3001"**
- Backend server is not running. Run `npm start` in backend folder

**Error: "Game not found"**
- Socket hasn't received the game ID properly. Check browser console

**Error: "Invalid credentials"**
- Database migration issue or user doesn't exist. Re-register

**Error: "Cannot find module 'socket.io'"**
- Dependencies not installed. Run `npm install` in backend

---

## **FILES THAT NEED FIXES:**

1. ✅ `backend/server.js` - Add resign handler
2. ✅ `backend/models/db.js` - Add error logging
3. ✅ Database schema - Add missing columns
4. ✅ `frontend/pages/game/[gameId].js` - Already has resign button
5. ❌ `components/RequireAuth.js` - Can be removed (not used)

