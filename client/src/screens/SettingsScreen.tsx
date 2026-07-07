import { useState } from "react";

export default function SettingsScreen() {
  const [companyName, setCompanyName] = useState(
    localStorage.getItem("companyName") || "LTM AI Studio"
  );

  const [businessEmail, setBusinessEmail] = useState(
    localStorage.getItem("businessEmail") || "m.bellaphant@icloud.com"
  );

  const [phone, setPhone] = useState(
    localStorage.getItem("businessPhone") || "612-492-1669"
  );

  const [invoicePrefix, setInvoicePrefix] = useState(
    localStorage.getItem("invoicePrefix") || "INV"
  );

  const [logo, setLogo] = useState(localStorage.getItem("companyLogo") || "");

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      const logoData = reader.result as string;
      setLogo(logoData);
      localStorage.setItem("companyLogo", logoData);
    };

    reader.readAsDataURL(file);
  }

  function saveSettings() {
    localStorage.setItem("companyName", companyName);
    localStorage.setItem("businessEmail", businessEmail);
    localStorage.setItem("businessPhone", phone);
    localStorage.setItem("invoicePrefix", invoicePrefix);

    alert("Settings saved successfully.");
  }

  return (
    <div>
      <h1>Settings</h1>
      <p>Configure your company information, invoice branding, and logo.</p>

      <div className="form-card">
        <h2>Company Settings</h2>

        {logo && (
          <img
            src={logo}
            alt="Company Logo"
            style={{
              width: "120px",
              height: "120px",
              objectFit: "contain",
              marginBottom: "20px",
              border: "1px solid #c0c0c0",
              borderRadius: "12px",
              padding: "10px",
            }}
          />
        )}

        <input type="file" accept="image/*" onChange={handleLogoUpload} />

        <input
          placeholder="Company Name"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />

        <input
          placeholder="Business Email"
          value={businessEmail}
          onChange={(e) => setBusinessEmail(e.target.value)}
        />

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          placeholder="Invoice Prefix"
          value={invoicePrefix}
          onChange={(e) => setInvoicePrefix(e.target.value)}
        />

        <button onClick={saveSettings}>Save Settings</button>
      </div>
    </div>
  );
}