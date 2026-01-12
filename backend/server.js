// backend/server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { Chess } = require('chess.js');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const gameRoutes = require('./routes/games');
const db = require('./models/db'); // Import the pool

const app = express();
app.use(cors());
app.use(express.json());

// API Routes
app.use('/auth', authRoutes);
app.use('/api', gameRoutes); // Protected game routes

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000', // Your Next.js app
    methods: ['GET', 'POST'],
  },
});

const games = {}; // In-memory store for active game logic

// Socket.IO Logic
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('joinGame', async ({ gameId }) => {
    socket.join(gameId);
    console.log(`User ${socket.id} joined game ${gameId}`);

    if (!games[gameId]) {
      // Check if game exists in DB
      const [gameRows] = await db.query('SELECT * FROM games WHERE id = ?', [gameId]);
      if (gameRows.length > 0) {
        games[gameId] = new Chess();
        // TODO: Load moves from 'moves' table to replay and get current FEN
        // For simplicity, we just start a new game
      } else {
        socket.emit('error', { message: 'Game not found' });
        return;
      }
    }
    
    // Send current board state
    socket.emit('boardState', games[gameId].fen());
  });

  socket.on('makeMove', async ({ gameId, move }) => {
    const game = games[gameId];
    if (!game) return;

    try {
      const result = game.move(move);

      if (result) {
        // Move is legal, save to DB
        // TODO: Get move_number
        await db.query(
          'INSERT INTO moves (game_id, move_number, piece, from_square, to_square, fen_after_move) VALUES (?, ?, ?, ?, ?, ?)',
          [gameId, game.history().length, result.piece, result.from, result.to, game.fen()]
        );

        // Broadcast move to all in room
        io.to(gameId).emit('moveMade', {
          fen: game.fen(),
          move: result,
        });

        if (game.isGameOver()) {
          const winner = game.turn() === 'w' ? 'black' : 'white';
          io.to(gameId).emit('gameOver', { result: 'checkmate', winner });
          // TODO: Update 'games' table with winner
        }
      } else {
        socket.emit('invalidMove', { message: 'Invalid move' });
      }
    } catch (e) {
      // This catches illegal move formats
      socket.emit('invalidMove', { message: 'Invalid move format' });
    }
  });

  socket.on('resignGame', ({ gameId }) => {
    if (!games[gameId]) return;

    const game = games[gameId];
    const winner = game.turn() === 'w' ? 'black' : 'white';
    
    io.to(gameId).emit('gameOver', { result: 'resignation', winner });
    console.log(`Game ${gameId}: Player resigned. ${winner} wins.`);
    
    // TODO: Update database with winner
    // TODO: Mark game as completed
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    // TODO: Handle user disconnection from a game
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});