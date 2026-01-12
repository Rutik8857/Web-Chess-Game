# CHESS APP ERROR MAP & SOLUTIONS

## 🗺️ WHERE THE ERRORS ARE:

```
FRONTEND                          BACKEND                        DATABASE
(React/Next.js)                   (Node.js/Express)              (MySQL)
    ↓                                 ↓                              ↓
┌──────────────────────┐      ┌──────────────────────┐      ┌──────────────────┐
│ pages/dashboard.js   │      │ server.js            │      │ chess_schema     │
│ ✅ Code is OK        │      │ ✅ Code is OK*       │      │ ❌ INCOMPLETE    │
│ ⚠️  No API response   │◄─────│ ❌ Not running       │◄─────│ ❌ is_ai_game    │
│                      │      │                      │      │    column missing│
├──────────────────────┤      ├──────────────────────┤      │ ❌ moves table   │
│ pages/game/[id].js   │      │ routes/games.js      │      │    missing       │
│ ✅ Code is OK        │      │ ✅ Code is OK        │      ├──────────────────┤
│ ⚠️  Socket not conn.  │      │ ✅ References OK     │      │ users table ✅   │
│                      │      │                      │      │ games table ⚠️   │
├──────────────────────┤      ├──────────────────────┤      └──────────────────┘
│ contexts/Auth*.js    │      │ controllers/         │            ↑
│ ✅ Code is OK        │      │ gameController.js    │            │
│ ✅ Token handling OK │      │ ✅ Code is OK*       │      ISSUE: Missing columns
│                      │      │ ⚠️  Uses is_ai_game  │      & tables in database
├──────────────────────┤      │                      │
│ package.json         │      ├──────────────────────┤
│ ❌ Dependencies NOT  │      │ package.json         │
│    installed (need   │      │ ❌ Dependencies NOT  │
│    npm install)      │      │    installed (need   │
└──────────────────────┘      │    npm install)      │
         ↑                     └──────────────────────┘
         │                              ↑
         └──────────────────────────────┘
              Socket.IO Connection
              ❌ NOT WORKING (Backend not running)
```

---

## 🔴 CRITICAL ERRORS & FIXES:

### Error #1: Missing Database Columns
```
LOCATION: backend/controllers/gameController.js (line 100)
ERROR:    Column 'is_ai_game' doesn't exist in table 'games'

CODE:
    'INSERT INTO games (..., is_ai_game) VALUES (..., ?)'
    
FIX:
    ALTER TABLE games ADD COLUMN is_ai_game BOOLEAN DEFAULT FALSE;
```

### Error #2: Missing Database Table
```
LOCATION: backend/server.js (line 58)
ERROR:    Table 'chess_schema.moves' doesn't exist

CODE:
    'INSERT INTO moves (game_id, move_number, ...) VALUES (...)'
    
FIX:
    CREATE TABLE moves (
      id INT AUTO_INCREMENT PRIMARY KEY,
      game_id VARCHAR(36) NOT NULL,
      move_number INT,
      piece VARCHAR(2),
      from_square VARCHAR(2),
      to_square VARCHAR(2),
      fen_after_move TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (game_id) REFERENCES games(id)
    );
```

### Error #3: Dependencies Not Installed
```
LOCATION: Any npm start command
ERROR:    Cannot find module 'express' or 'next'

CODE:
    npm start (without running npm install)
    
FIX:
    npm install
```

### Error #4: Backend Not Running
```
LOCATION: Frontend Socket.IO connection
ERROR:    Cannot connect to http://localhost:3001

CODE:
    socket = io('http://localhost:3001')
    
FIX:
    cd backend && npm start
```

### Error #5: MySQL Not Running
```
LOCATION: backend/models/db.js connection
ERROR:    ECONNREFUSED 127.0.0.1:3306

CODE:
    pool.getConnection()
    
FIX:
    Start MySQL service (Windows Services panel)
```

---

## 🔧 THE FIX PROCESS:

```
                    START
                      ↓
          [ Database Schema Ready? ]
                  /            \
               NO              YES
                ↓               ↓
          [Create Schema]  [Dependencies OK?]
          (Run SQL cmds)     /        \
                ↓          NO        YES
            [Retry]        ↓         ↓
                      [npm      [Servers OK?]
                     install]      /      \
                         ↓        NO      YES
                       [Retry]    ↓       ↓
                             [Start   [Open Browser]
                              MySQL]   [localhost:3000]
                                ↓
                             [Start Backend]
                                ↓
                             [Start Frontend]
                                ↓
                               [Retry]
                                ↓
                          [ ✅ WORKING! ]
```

---

## 📊 ERROR TIMELINE:

```
00:00 - App start attempt
  └─ Frontend tries to connect to Backend on :3001
  └─ ❌ FAILS: Backend not running
  
01:00 - Start Backend with npm start
  └─ Backend tries to connect to MySQL on :3306
  └─ ❌ FAILS: MySQL not running
  
02:00 - Start MySQL service
  └─ Backend connects to MySQL
  └─ ❌ FAILS: Database "chess_schema" doesn't exist
  
03:00 - Create database and tables
  └─ Backend connects successfully
  └─ ✅ SUCCESS: Backend starts
  
04:00 - Frontend connects to Backend
  └─ ❌ FAILS: dependencies not installed
  
05:00 - Run npm install (backend & frontend)
  └─ Both can start
  └─ ✅ SUCCESS: Connected
  
06:00 - User tries to create game
  └─ ❌ FAILS: is_ai_game column missing
  
07:00 - Add missing column with ALTER TABLE
  └─ ✅ SUCCESS: Game creation works
  
08:00 - User tries to make a move
  └─ ❌ FAILS: moves table doesn't exist
  
09:00 - Create moves table
  └─ ✅ SUCCESS: Everything working!
```

---

## 🎯 SOLUTION SUMMARY:

| Component | Issue | Fix | Time |
|-----------|-------|-----|------|
| Database | Schema incomplete | Run SQL (init.sql) | 3 min |
| Backend | Dependencies missing | npm install | 2 min |
| Frontend | Dependencies missing | npm install | 2 min |
| MySQL | Server not running | Start service | 1 min |
| Backend | Server not running | npm start | 1 min |
| Frontend | Server not running | npm run dev | 1 min |
| Testing | Verify it works | Test in browser | 2 min |
| **TOTAL** | **6 issues** | **All fixed** | **~15 min** |

---

## ✅ SUCCESS CHECKLIST:

```
BEFORE                          AFTER
❌ Database incomplete          ✅ All tables exist
❌ Dependencies missing         ✅ node_modules folders exist
❌ MySQL not running           ✅ MySQL service running
❌ Backend not running         ✅ Backend server on :3001
❌ Frontend not running        ✅ Frontend server on :3000
❌ Can't sign up               ✅ Can sign up
❌ Can't login                 ✅ Can login
❌ Can't create game           ✅ Can create game
❌ Can't move pieces           ✅ Can move pieces
❌ Browser shows errors        ✅ No errors in console
```

---

**Start with SETUP_GUIDE.md for detailed instructions!**
