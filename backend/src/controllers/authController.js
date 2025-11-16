const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'secretkey';

exports.registerUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  const passwordHash = bcrypt.hashSync(password, 10);

  const sql = `INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)`;
  db.run(sql, [email, passwordHash, 'user'], function (err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Registration failed' });
    }

    const user = { id: this.lastID, email, role: 'user' };
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '1h' });

    res.status(201).json({ token, user });
  });
};

exports.loginUser = (req, res) => {
  const { email, password } = req.body;

  const sql = `SELECT * FROM users WHERE email = ?`;
  db.get(sql, [email], (err, row) => {
    if (err || !row) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isValid = bcrypt.compareSync(password, row.password_hash);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = { id: row.id, email: row.email, role: row.role };
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '1h' });

    res.json({ token, user });
  });
};
