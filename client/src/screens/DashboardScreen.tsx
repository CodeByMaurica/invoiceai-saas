import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import RevenueChart from "../components/RevenueChart";
import type { ActivityResponse, DashboardStats } from "../types";

export default function DashboardScreen() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activity, setActivity] = useState<ActivityResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadDashboard();
  }, []);

  /**
   * Loads dashboard analytics and recent activity.
   * This keeps the SaaS dashboard connected to live PostgreSQL data.
   */
  async function loadDashboard() {
    try {
      const [statsResponse, activityResponse] = await Promise.all([
        API.get("/dashboard/stats"),
        API.get("/activity"),
      ]);

      setStats(statsResponse.data);
      setActivity(activityResponse.data);
    } catch (error) {
      console.error("Failed to load dashboard", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <h2>Loading dashboard...</h2>;
  }

  return (
    <div>
      <div
        className="card"
        style={{
          marginBottom: "20px",
          background: "linear-gradient(135deg, #008080, #121212)",
          color: "white",
        }}
      >
        <h1>Welcome back, Maurica 👋</h1>
        <p>Here's what's happening in your business today.</p>
      </div>

      <h1>InvoiceAI Dashboard</h1>
      <p>Track clients, invoices, revenue, payments, and business activity.</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <div className="card">
          <h3>Total Clients</h3>
          <h1>{stats?.totalClients}</h1>
        </div>

        <div className="card">
          <h3>Total Invoices</h3>
          <h1>{stats?.totalInvoices}</h1>
        </div>

        <div className="card" style={{ borderLeft: "6px solid #008080" }}>
          <h3>Paid Revenue</h3>
          <h1>${stats?.totalRevenue}</h1>
        </div>

        <div className="card" style={{ borderLeft: "6px solid #c0c0c0" }}>
          <h3>Pending Revenue</h3>
          <h1>${stats?.pendingRevenue}</h1>
        </div>

        <div className="card" style={{ borderLeft: "6px solid #d4af37" }}>
          <h3>Average Invoice</h3>
          <h1>${stats?.averageInvoiceAmount}</h1>
        </div>

        <div className="card" style={{ borderLeft: "6px solid #008080" }}>
          <h3>Paid Invoices</h3>
          <h1>{stats?.paidInvoices}</h1>
        </div>

        <div className="card" style={{ borderLeft: "6px solid #d4af37" }}>
          <h3>Pending Invoices</h3>
          <h1>{stats?.pendingInvoices}</h1>
        </div>
      </div>

      <div className="card" style={{ marginTop: "20px" }}>
        <h2>Quick Actions</h2>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button onClick={() => navigate("/clients")}>+ New Client</button>
          <button onClick={() => navigate("/invoices")}>+ New Invoice</button>
          <button onClick={() => window.print()}>Download Reports</button>
          <button onClick={() => navigate("/pricing")}>View Pricing</button>
          <button onClick={() => navigate("/settings")}>Settings</button>
        </div>
      </div>

      {stats && (
        <div style={{ marginTop: "30px" }}>
          <RevenueChart
            totalRevenue={stats.totalRevenue}
            pendingRevenue={stats.pendingRevenue}
          />
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div className="card">
          <h2>Recent Clients</h2>

          {activity?.recentClients.length === 0 ? (
            <p>No recent clients yet.</p>
          ) : (
            activity?.recentClients.map((client) => (
              <div
                key={client.id}
                style={{
                  padding: "10px 0",
                  borderBottom: "1px solid #e5e5e5",
                }}
              >
                <strong>{client.name}</strong>
                <br />
                {client.company || "No company listed"}
              </div>
            ))
          )}
        </div>

        <div className="card">
          <h2>Recent Invoices</h2>

          {activity?.recentInvoices.length === 0 ? (
            <p>No recent invoices yet.</p>
          ) : (
            activity?.recentInvoices.map((invoice) => (
              <div
                key={invoice.id}
                style={{
                  padding: "10px 0",
                  borderBottom: "1px solid #e5e5e5",
                }}
              >
                <strong>{invoice.invoice_number}</strong>
                <br />
                {invoice.client_name || "Unknown Client"}
                <br />${invoice.amount} • {invoice.status}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}