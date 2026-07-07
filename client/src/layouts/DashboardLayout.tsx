import { Link, Outlet, useNavigate } from "react-router-dom";

export default function DashboardLayout() {
  const navigate = useNavigate();

  const companyLogo = localStorage.getItem("companyLogo");
  const companyName = localStorage.getItem("companyName") || "InvoiceAI";

  function handleLogout() {
    localStorage.removeItem("invoiceai_token");
    navigate("/login");
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: "260px",
          padding: "24px",
          background: "#121212",
          color: "white",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "25px" }}>
          {companyLogo && (
            <img
              src={companyLogo}
              alt="Company Logo"
              style={{
                width: "90px",
                height: "90px",
                objectFit: "contain",
                borderRadius: "12px",
                marginBottom: "10px",
                border: "2px solid #d4af37",
                background: "#ffffff",
                padding: "5px",
              }}
            />
          )}

          <h2 style={{ color: "#d4af37", marginBottom: 4, fontSize: "30px" }}>
            InvoiceAI
          </h2>

          <p style={{ color: "#c0c0c0", fontSize: "14px" }}>
            By CodeByMaurica
          </p>

          <h3 style={{ color: "#008080", marginTop: "12px" }}>
            {companyName}
          </h3>

          <p style={{ color: "#c0c0c0", fontSize: "12px" }}>
            Smart Invoicing. Faster Payments.
          </p>
        </div>

        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            marginTop: "32px",
          }}
        >
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/clients">Clients</Link>
          <Link to="/invoices">Invoices</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/settings">Settings</Link>
        </nav>

        <button
          onClick={handleLogout}
          style={{
            marginTop: "40px",
            width: "100%",
            background: "#d4af37",
            color: "#121212",
          }}
        >
          Logout
        </button>
      </aside>

      <main style={{ flex: 1, padding: "32px" }}>
        <Outlet />
      </main>
    </div>
  );
}