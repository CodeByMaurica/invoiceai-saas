const express = require("express");
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * Get all invoices for the logged-in user.
 * Includes the client name so the frontend can display invoices clearly.
 */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const invoices = await pool.query(
      `SELECT invoices.*, clients.name AS client_name
       FROM invoices
       LEFT JOIN clients ON invoices.client_id = clients.id
       WHERE invoices.user_id = $1
       ORDER BY invoices.created_at DESC`,
      [req.user.id]
    );

    res.json(invoices.rows);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get invoices",
      error: error.message,
    });
  }
});

/**
 * Create a new invoice.
 */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { client_id, invoice_number, description, amount, status } = req.body;

    if (!client_id || !invoice_number || !description || !amount) {
      return res.status(400).json({
        message: "Client, invoice number, description, and amount are required",
      });
    }

    const newInvoice = await pool.query(
      `INSERT INTO invoices (user_id, client_id, invoice_number, description, amount, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [req.user.id, client_id, invoice_number, description, amount, status || "Pending"]
    );

    res.status(201).json(newInvoice.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create invoice",
      error: error.message,
    });
  }
});

/**
 * Update a full invoice.
 */
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { client_id, invoice_number, description, amount, status } = req.body;

    if (!client_id || !invoice_number || !description || !amount) {
      return res.status(400).json({
        message: "Client, invoice number, description, and amount are required",
      });
    }

    const updatedInvoice = await pool.query(
      `UPDATE invoices
       SET client_id = $1,
           invoice_number = $2,
           description = $3,
           amount = $4,
           status = $5
       WHERE id = $6 AND user_id = $7
       RETURNING *`,
      [client_id, invoice_number, description, amount, status || "Pending", id, req.user.id]
    );

    if (updatedInvoice.rows.length === 0) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json(updatedInvoice.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update invoice",
      error: error.message,
    });
  }
});

/**
 * Update invoice status only.
 */
router.put("/:id/status", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedInvoice = await pool.query(
      `UPDATE invoices
       SET status = $1
       WHERE id = $2 AND user_id = $3
       RETURNING *`,
      [status, id, req.user.id]
    );

    if (updatedInvoice.rows.length === 0) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json(updatedInvoice.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update invoice status",
      error: error.message,
    });
  }
});

/**
 * Delete invoice.
 */
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    const deletedInvoice = await pool.query(
      `DELETE FROM invoices
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [id, req.user.id]
    );

    if (deletedInvoice.rows.length === 0) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json({ message: "Invoice deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete invoice",
      error: error.message,
    });
  }
});

module.exports = router;