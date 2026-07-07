import { useState } from "react";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for testing InvoiceAI.",
    features: ["Up to 5 invoices/month", "Up to 5 clients", "AI descriptions limited", "PDF downloads"],
  },
  {
    name: "Pro",
    price: "$19",
    description: "For freelancers and small businesses.",
    features: ["Unlimited invoices", "Unlimited clients", "AI descriptions", "PDF downloads", "Priority support"],
    popular: true,
  },
  {
    name: "Business",
    price: "$49",
    description: "For growing teams and agencies.",
    features: ["Everything in Pro", "Team access", "Advanced analytics", "Custom branding", "Stripe payments"],
  },
];

export default function PricingScreen() {
  const [selectedPlan, setSelectedPlan] = useState("");

  function handleChoosePlan(planName: string) {
    setSelectedPlan(`${planName} plan selected. Stripe checkout will be connected next.`);
  }

  return (
    <div>
      <h1>Pricing</h1>
      <p>Simple plans for freelancers, small businesses, and growing teams.</p>

      {selectedPlan && (
        <div className="card" style={{ marginTop: "20px", borderLeft: "6px solid #008080" }}>
          <strong>{selectedPlan}</strong>
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
          marginTop: "32px",
        }}
      >
        {plans.map((plan) => (
          <div
            className="card"
            key={plan.name}
            style={{ border: plan.popular ? "2px solid #d4af37" : undefined }}
          >
            {plan.popular && <p style={{ color: "#d4af37", fontWeight: 700 }}>Most Popular</p>}

            <h2 style={{ color: "#008080" }}>{plan.name}</h2>
            <h1>
              {plan.price}
              <span style={{ fontSize: "14px" }}>/month</span>
            </h1>

            <p>{plan.description}</p>

            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => handleChoosePlan(plan.name)}
              style={{ width: "100%", marginTop: "16px" }}
            >
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}