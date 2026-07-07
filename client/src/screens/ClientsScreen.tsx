import { useEffect, useState } from "react";
import API from "../api/axios";
import type { Client } from "../types";

export default function ClientsScreen() {
  const [clients, setClients] = useState<Client[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");

  const [editingClientId, setEditingClientId] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadClients();
  }, []);

  async function loadClients() {
    try {
      const response = await API.get("/clients");
      setClients(response.data);
    } catch (error) {
      console.error("Failed to load clients", error);
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setName("");
    setEmail("");
    setCompany("");
    setPhone("");
    setEditingClientId(null);
    setError("");
  }

  function startEditing(client: Client) {
    setEditingClientId(client.id);
    setName(client.name || "");
    setEmail(client.email || "");
    setCompany(client.company || "");
    setPhone(client.phone || "");
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Client name is required.");
      return;
    }

    try {
      if (editingClientId) {
        await API.put(`/clients/${editingClientId}`, {
          name,
          email,
          company,
          phone,
        });
      } else {
        await API.post("/clients", {
          name,
          email,
          company,
          phone,
        });
      }

      resetForm();
      loadClients();
    } catch (error) {
      console.error("Failed to save client", error);
      setError("Failed to save client. Please try again.");
    }
  }

  async function deleteClient(id: number) {
    try {
      await API.delete(`/clients/${id}`);
      loadClients();
    } catch (error) {
      console.error("Failed to delete client", error);
    }
  }

  const filteredClients = clients.filter((client) => {
    const search = searchTerm.toLowerCase();

    return (
      (client.name || "").toLowerCase().includes(search) ||
      (client.company || "").toLowerCase().includes(search) ||
      (client.email || "").toLowerCase().includes(search)
    );
  });

  return (
    <div>
      <h1>Clients</h1>
      <p>Manage the businesses and customers you create invoices for.</p>

      <div className="form-card">
        <h2>{editingClientId ? "Edit Client" : "Add New Client"}</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Client Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Client Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            placeholder="Company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          <input
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          {error && (
            <p style={{ color: "#d9534f", fontWeight: 700 }}>{error}</p>
          )}

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button type="submit">
              {editingClientId ? "Save Changes" : "Add Client"}
            </button>

            {editingClientId && (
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

      <div className="card" style={{ marginTop: "20px" }}>
        <input
          placeholder="Search clients by name, company, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <h2 style={{ marginTop: "32px" }}>Client List</h2>

      <p style={{ color: "#666", marginBottom: "15px" }}>
        Showing {filteredClients.length} of {clients.length} clients
      </p>

      {loading ? (
        <p>Loading clients...</p>
      ) : filteredClients.length === 0 ? (
        <div className="card">
          <p>No clients found.</p>
        </div>
      ) : (
        <div>
          {filteredClients.map((client) => (
            <div className="list-card" key={client.id}>
              <h3>{client.name}</h3>

              <p>
                <strong>Company:</strong> {client.company}
              </p>

              <p>
                <strong>Email:</strong> {client.email}
              </p>

              <p>
                <strong>Phone:</strong> {client.phone}
              </p>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button onClick={() => startEditing(client)}>Edit</button>

                <button
                  onClick={() => deleteClient(client.id)}
                  style={{ background: "#d9534f" }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}