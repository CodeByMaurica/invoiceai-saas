const express = require("express");
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * Dashboard activity feed.
 */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const recentClients = await pool.query(
      `SELECT *
       FROM clients
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 5`,
      [req.user.id]
    );

    const recentInvoices = await pool.query(
      `SELECT invoices.*, clients.name AS client_name
       FROM invoices
       LEFT JOIN clients ON invoices.client_id = clients.id
       WHERE invoices.user_id = $1
       ORDER BY invoices.created_at DESC
       LIMIT 5`,
      [req.user.id]
    );

    res.json({
      recentClients: recentClients.rows,
      recentInvoices: recentInvoices.rows,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to load activity",
      error: error.message,
    });
  }
});

module.exports = router;