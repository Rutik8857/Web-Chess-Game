// backend/routes/games.js
// const express = require('express');
// const router = express.Router();
// const gameController = require('../controllers/gameController');
// const authMiddleware = require('../middleware/authMiddleware');

// // All routes here are protected
// router.use(authMiddleware);

// router.post('/create', gameController.createGame);
// router.get('/mygames', gameController.getUserGames);

// module.exports = router;

// backend/routes/games.js
const express = require('express');
const router = express.Router();
const gameController = require('../controllers/gameController');
const authMiddleware = require('../middleware/authMiddleware');

// All routes here are protected
router.use(authMiddleware);

router.post('/create', gameController.createGame);
router.post('/create-ai', gameController.createAIGame); // <-- ADD THIS LINE
router.get('/mygames', gameController.getUserGames);

module.exports = router;