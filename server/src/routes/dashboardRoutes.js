const express = require("express");
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/**
 * Gets dashboard summary numbers for the logged-in user.
 * This powers the SaaS dashboard cards.
 */
router.get("/stats", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    const clientsResult = await pool.query(
      "SELECT COUNT(*) FROM clients WHERE user_id = $1",
      [userId]
    );

    const invoicesResult = await pool.query(
      "SELECT * FROM invoices WHERE user_id = $1",
      [userId]
    );

    const invoices = invoicesResult.rows;

    const totalInvoices = invoices.length;

    const totalRevenue = invoices
      .filter((invoice) => invoice.status === "Paid")
      .reduce((sum, invoice) => sum + Number(invoice.amount), 0);

    const pendingRevenue = invoices
      .filter((invoice) => invoice.status !== "Paid")
      .reduce((sum, invoice) => sum + Number(invoice.amount), 0);

    const paidInvoices = invoices.filter(
      (invoice) => invoice.status === "Paid"
    ).length;

    const pendingInvoices = invoices.filter(
      (invoice) => invoice.status !== "Paid"
    ).length;

    const averageInvoiceAmount =
      totalInvoices > 0
        ? invoices.reduce(
            (sum, invoice) => sum + Number(invoice.amount),
            0
          ) / totalInvoices
        : 0;

    res.json({
      totalClients: Number(clientsResult.rows[0].count),
      totalInvoices,
      totalRevenue,
      pendingRevenue,
      paidInvoices,
      pendingInvoices,
      averageInvoiceAmount: Number(
        averageInvoiceAmount.toFixed(2)
      ),
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to load dashboard stats",
      error: error.message,
    });
  }
});

module.exports = router;