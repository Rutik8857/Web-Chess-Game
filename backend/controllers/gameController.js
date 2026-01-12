// // backend/controllers/gameController.js
// const { v4: uuidv4 } = require('uuid');
// const db = require('../models/db');

// exports.createGame = async (req, res) => {
//   const userId = req.user.userId; // From authMiddleware
//   const gameId = uuidv4();
  
//   // Randomly assign player as white or black
//   const isWhite = Math.random() < 0.5;
//   const whitePlayerId = isWhite ? userId : null;
//   const blackPlayerId = isWhite ? null : userId;

//   try {
//     await db.query(
//       'INSERT INTO games (id, white_player_id, black_player_id, status) VALUES (?, ?, ?, ?)',
//       [gameId, whitePlayerId, blackPlayerId, 'pending'] // 'pending' until 2nd player joins
//     );
//     res.status(201).json({ gameId, color: isWhite ? 'white' : 'black' });
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };

// exports.getUserGames = async (req, res) => {
//   const userId = req.user.userId;
//   try {
//     const [games] = await db.query(
//       `SELECT g.id, g.status, g.start_time,
//              w.username AS white_username, 
//              b.username AS black_username,
//              win.username AS winner_username
//       FROM games g
//       LEFT JOIN users w ON g.white_player_id = w.id
//       LEFT JOIN users b ON g.black_player_id = b.id
//       LEFT JOIN users win ON g.winner_id = win.id
//       WHERE g.white_player_id = ? OR g.black_player_id = ?
//       ORDER BY g.start_time DESC`,
//       [userId, userId]
//     );
//     res.json(games);
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };

// backend/controllers/gameController.js
// const { v4: uuidv4 } = require('uuid');
// const db = require('../models/db');

// exports.createGame = async (req, res) => {
//   const userId = req.user.userId; // From authMiddleware
//   const gameId = uuidv4();
  
//   // Randomly assign player as white or black
//   const isWhite = Math.random() < 0.5;
//   const whitePlayerId = isWhite ? userId : null;
//   const blackPlayerId = isWhite ? null : userId;

//   try {
//     await db.query(
//       'INSERT INTO games (id, white_player_id, black_player_id, status) VALUES (?, ?, ?, ?)',
//       [gameId, whitePlayerId, blackPlayerId, 'pending'] // 'pending' until 2nd player joins
//     );
//     res.status(201).json({ gameId, color: isWhite ? 'white' : 'black' });
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };

// // --- ADD THIS NEW FUNCTION ---
// exports.createAIGame = async (req, res) => {
//   const userId = req.user.userId; // Human player
//   const gameId = uuidv4();

//   // In an AI game, the human is always White (for simplicity)
//   // The AI (Black) is represented by a NULL black_player_id
//   try {
//     await db.query(
//       'INSERT INTO games (id, white_player_id, black_player_id, status) VALUES (?, ?, ?, ?)',
//       [gameId, userId, null, 'active'] // AI games are active immediately
//     );
//     res.status(201).json({ gameId, color: 'white' });
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };
// // --- END OF NEW FUNCTION ---

// exports.getUserGames = async (req, res) => {
//   const userId = req.user.userId;
//   try {
//     const [games] = await db.query(
//       `SELECT g.id, g.status, g.start_time,
//              w.username AS white_username, 
//              b.username AS black_username,
//              win.username AS winner_username
//       FROM games g
//       LEFT JOIN users w ON g.white_player_id = w.id
//       LEFT JOIN users b ON g.black_player_id = b.id
//       LEFT JOIN users win ON g.winner_id = win.id
//       WHERE g.white_player_id = ? OR g.black_player_id = ?
//       ORDER BY g.start_time DESC`,
//       [userId, userId]
//     );
//     res.json(games);
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };

// backend/controllers/gameController.js
const { v4: uuidv4 } = require('uuid');
const db = require('../models/db');

exports.createGame = async (req, res) => {
  const userId = req.user.userId;
  const gameId = uuidv4();
  
  const isWhite = Math.random() < 0.5;
  const whitePlayerId = isWhite ? userId : null;
  const blackPlayerId = isWhite ? null : userId;

  try {
    await db.query(
      // SET is_ai_game = false
      'INSERT INTO games (id, white_player_id, black_player_id, status, is_ai_game) VALUES (?, ?, ?, ?, ?)',
      [gameId, whitePlayerId, blackPlayerId, 'pending', false] 
    );
    res.status(201).json({ gameId, color: isWhite ? 'white' : 'black' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.createAIGame = async (req, res) => {
  const userId = req.user.userId; // Human is White
  const gameId = uuidv4();

  try {
    await db.query(
      // SET is_ai_game = true
      'INSERT INTO games (id, white_player_id, black_player_id, status, is_ai_game) VALUES (?, ?, ?, ?, ?)',
      [gameId, userId, null, 'active', true] // Black player is NULL, AI game is TRUE
    );
    res.status(201).json({ gameId, color: 'white' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getUserGames = async (req, res) => {
  const userId = req.user.userId;
  try {
    // SELECT the new is_ai_game column
    const [games] = await db.query(
      `SELECT g.id, g.status, g.start_time, g.is_ai_game,
             w.username AS white_username, 
             b.username AS black_username,
             win.username AS winner_username
      FROM games g
      LEFT JOIN users w ON g.white_player_id = w.id
      LEFT JOIN users b ON g.black_player_id = b.id
      LEFT JOIN users win ON g.winner_id = win.id
      WHERE g.white_player_id = ? OR g.black_player_id = ?
      ORDER BY g.start_time DESC`,
      [userId, userId]
    );
    res.json(games);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

