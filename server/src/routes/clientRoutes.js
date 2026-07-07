const express = require("express");
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * Get all clients for the logged-in user.
 */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const clients = await pool.query(
      "SELECT * FROM clients WHERE user_id = $1 ORDER BY created_at DESC",
      [req.user.id]
    );

    res.json(clients.rows);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get clients",
      error: error.message,
    });
  }
});

/**
 * Create a new client.
 */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { name, email, company, phone } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Client name is required" });
    }

    const newClient = await pool.query(
      `INSERT INTO clients (user_id, name, email, company, phone)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [req.user.id, name, email, company, phone]
    );

    res.status(201).json(newClient.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create client",
      error: error.message,
    });
  }
});

/**
 * Update an existing client.
 */
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, company, phone } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Client name is required" });
    }

    const updatedClient = await pool.query(
      `UPDATE clients
       SET name = $1, email = $2, company = $3, phone = $4
       WHERE id = $5 AND user_id = $6
       RETURNING *`,
      [name, email, company, phone, id, req.user.id]
    );

    if (updatedClient.rows.length === 0) {
      return res.status(404).json({ message: "Client not found" });
    }

    res.json(updatedClient.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update client",
      error: error.message,
    });
  }
});

/**
 * Delete a client.
 */
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedClient = await pool.query(
      `DELETE FROM clients
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [id, req.user.id]
    );

    if (deletedClient.rows.length === 0) {
      return res.status(404).json({ message: "Client not found" });
    }

    res.json({ message: "Client deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete client",
      error: error.message,
    });
  }
});

module.exports = router;