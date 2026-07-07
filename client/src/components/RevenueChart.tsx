import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface RevenueChartProps {
  totalRevenue: number;
  pendingRevenue: number;
}

export default function RevenueChart({
  totalRevenue,
  pendingRevenue,
}: RevenueChartProps) {
  const data = [
    { name: "Paid Revenue", value: totalRevenue },
    { name: "Pending Revenue", value: pendingRevenue },
  ];

  return (
    <div className="card">
      <h2>Revenue Overview</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#008080" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}