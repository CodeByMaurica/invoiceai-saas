import { useEffect, useState } from "react";
import API from "../api/axios";
import type { Client, Invoice } from "../types";
import { generateInvoicePDF } from "../utils/pdfGenerator";

export default function InvoicesScreen() {
  const [clients, setClients] = useState<Client[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const [clientId, setClientId] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [aiPrompt, setAiPrompt] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<"Pending" | "Paid" | "Overdue">("Pending");

  const [editingInvoiceId, setEditingInvoiceId] = useState<number | null>(null);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    loadClients();
    loadInvoices();
  }, []);

  async function loadClients() {
    try {
      const response = await API.get("/clients");
      setClients(response.data);
    } catch (error) {
      console.error("Failed to load clients", error);
    }
  }

  async function loadInvoices() {
    try {
      const response = await API.get("/invoices");
      setInvoices(response.data);
    } catch (error) {
      console.error("Failed to load invoices", error);
    }
  }

  function resetForm() {
    setClientId("");
    setInvoiceNumber("");
    setAiPrompt("");
    setDescription("");
    setAmount("");
    setStatus("Pending");
    setEditingInvoiceId(null);
    setError("");
  }

  function startEditing(invoice: Invoice) {
    setEditingInvoiceId(invoice.id);
    setClientId(String(invoice.client_id));
    setInvoiceNumber(invoice.invoice_number || "");
    setDescription(invoice.description || "");
    setAmount(String(invoice.amount || ""));
    setStatus(invoice.status || "Pending");
    setAiPrompt("");
    setError("");
  }

  async function generateDescription() {
    if (!aiPrompt.trim()) {
      alert("Please enter the service you provided first.");
      return;
    }

    try {
      setGenerating(true);

      const response = await API.post("/ai/generate-description", {
        prompt: aiPrompt,
      });

      setDescription(response.data.description);
    } catch (error) {
      console.error("AI generation failed", error);
      alert("AI description failed. Please try again.");
    } finally {
      setGenerating(false);
    }
  }

  async function handleSubmitInvoice(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!clientId || !invoiceNumber || !description || !amount) {
      setError("Please complete all invoice fields before saving.");
      return;
    }

    try {
      const payload = {
        client_id: Number(clientId),
        invoice_number: invoiceNumber,
        description,
        amount: Number(amount),
        status,
      };

      if (editingInvoiceId) {
        await API.put(`/invoices/${editingInvoiceId}`, payload);
      } else {
        await API.post("/invoices", payload);
      }

      resetForm();
      loadInvoices();
    } catch (error) {
      console.error("Failed to save invoice", error);
      setError("Failed to save invoice. Please try again.");
    }
  }

  async function markAsPaid(id: number) {
    try {
      await API.put(`/invoices/${id}/status`, {
        status: "Paid",
      });

      loadInvoices();
    } catch (error) {
      console.error("Failed to update invoice", error);
    }
  }

  async function deleteInvoice(id: number) {
    try {
      await API.delete(`/invoices/${id}`);
      loadInvoices();
    } catch (error) {
      console.error("Failed to delete invoice", error);
    }
  }

  const filteredInvoices = invoices.filter((invoice) => {
    const currentInvoiceNumber = invoice.invoice_number || "";
    const currentClientName = invoice.client_name || "";
    const currentStatus = invoice.status || "";

    const matchesSearch =
      currentInvoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      currentClientName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "All" || currentStatus === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <h1>Invoices</h1>
      <p>Create, edit, track, and manage client invoices with AI-powered descriptions.</p>

      <div className="form-card">
        <h2>{editingInvoiceId ? "Edit Invoice" : "Create Invoice"}</h2>

        <form onSubmit={handleSubmitInvoice}>
          <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
            <option value="">Select Client</option>

            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>

          <input
            placeholder="Invoice Number"
            value={invoiceNumber}
            onChange={(e) => setInvoiceNumber(e.target.value)}
          />

          <input
            placeholder="What service did you provide? Example: Website redesign for beauty salon"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
          />

          <button type="button" onClick={generateDescription} disabled={generating}>
            {generating ? "Generating..." : "Generate AI Description"}
          </button>

          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as "Pending" | "Paid" | "Overdue")}
          >
            <option value="Pending">Pending</option>
            <option value="Paid">Paid</option>
            <option value="Overdue">Overdue</option>
          </select>

          {error && <p style={{ color: "#d9534f", fontWeight: 700 }}>{error}</p>}

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button type="submit">
              {editingInvoiceId ? "Save Changes" : "Create Invoice"}
            </button>

            {editingInvoiceId && (
              <button
                type="button"
                onClick={resetForm}
                style={{ background: "#c0c0c0", color: "#121212" }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <h2 style={{ marginTop: "32px" }}>Invoice List</h2>

      <p style={{ color: "#666", marginBottom: "15px" }}>
        Showing {filteredInvoices.length} of {invoices.length} invoices
      </p>

      <div className="card" style={{ marginBottom: "20px" }}>
        <input
          placeholder="Search by invoice number or client name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
          <option value="Overdue">Overdue</option>
        </select>
      </div>

      {filteredInvoices.length === 0 ? (
        <div className="card">
          <p>No invoices found.</p>
        </div>
      ) : (
        filteredInvoices.map((invoice) => (
          <div className="list-card" key={invoice.id}>
            <h3>{invoice.invoice_number}</h3>

            <p>
              <strong>Client:</strong> {invoice.client_name}
            </p>
            <p>
              <strong>Description:</strong> {invoice.description}
            </p>
            <p>
              <strong>Amount:</strong> ${invoice.amount}
            </p>
            <p>
              <strong>Status:</strong> {invoice.status}
            </p>

            <div style={{ display: "flex", gap: "10px", marginTop: "10px", flexWrap: "wrap" }}>
              <button onClick={() => startEditing(invoice)}>Edit</button>

              {invoice.status !== "Paid" && (
                <button onClick={() => markAsPaid(invoice.id)}>Mark Paid</button>
              )}

              <button onClick={() => generateInvoicePDF(invoice)}>Download PDF</button>

              <button
                onClick={() => deleteInvoice(invoice.id)}
                style={{ background: "#d9534f" }}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}