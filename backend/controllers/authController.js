// backend/controllers/authController.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models/db');

// exports.signup = async (req, res) => {
//   const { username, email, password } = req.body;
//   try {
//     const [existingUser] = await db.query('SELECT * FROM users WHERE email = ? OR username = ?', [email, username]);
//     if (existingUser.length > 0) {
//       return res.status(400).json({ message: 'User already exists' });
//     }

//     const hashedPassword = await bcrypt.hash(password, 12);
//     const [result] = await db.query(
//       'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
//       [username, email, hashedPassword]
//     );
//     res.status(201).json({ message: 'User created!', userId: result.insertId });
//   } catch (error) {
//     res.status(500).json({ message: 'Server error', error: error.message });
//   }
// };

// backend/controllers/authController.js
exports.signup = async (req, res) => {
  try { // <--- MAKE SURE THIS IS HERE
    const { username, email, password } = req.body;
    
    // Check for missing fields
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const [existingUser] = await db.query('SELECT * FROM users WHERE email = ? OR username = ?', [email, username]);
    
    if (existingUser.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    
    const [result] = await db.query(
      'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
      [username, email, hashedPassword]
    );
    
    res.status(201).json({ message: 'User created!', userId: result.insertId });

  } catch (error) { // <--- AND THIS IS HERE
    console.error('Signup Error:', error); // This prints the error to your terminal
    res.status(500).json({ message: 'Server error during signup' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({ token, userId: user.id, username: user.username });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};