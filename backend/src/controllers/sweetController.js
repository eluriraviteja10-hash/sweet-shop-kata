const db = require('../db');

// GET all sweets
exports.getAllSweets = (req, res) => {
  db.all("SELECT * FROM sweets", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: "Failed to fetch sweets" });
    }
    res.json(rows);
  });
};

// CREATE new sweet (admin)
exports.createSweet = (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category || price == null || quantity == null) {
    return res.status(400).json({ message: "All fields required" });
  }

  const sql = `INSERT INTO sweets (name, category, price, quantity)
               VALUES (?, ?, ?, ?)`;

  db.run(sql, [name, category, price, quantity], function (err) {
    if (err) {
      return res.status(500).json({ message: "Failed to create sweet" });
    }

    res.status(201).json({
      id: this.lastID,
      name,
      category,
      price,
      quantity
    });
  });
};

// PURCHASE sweet
exports.purchaseSweet = (req, res) => {
  const id = req.params.id;
  const qty = req.body.quantity || 1;

  db.get("SELECT * FROM sweets WHERE id = ?", [id], (err, sweet) => {
    if (err || !sweet) {
      return res.status(404).json({ message: "Sweet not found" });
    }

    if (sweet.quantity < qty) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    const newQty = sweet.quantity - qty;

    db.run("UPDATE sweets SET quantity = ? WHERE id = ?", [newQty, id], (err2) => {
      if (err2) {
        return res.status(500).json({ message: "Purchase failed" });
      }

      res.json({
        message: "Purchase successful",
        remaining: newQty
      });
    });
  });
};
