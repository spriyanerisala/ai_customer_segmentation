import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function ClusterChart({ customers }) {

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl">

      <h2 className="text-2xl font-bold mb-6">
        Customer Cluster Visualization
      </h2>

      <ResponsiveContainer width="100%" height={400}>

        <ScatterChart>

          <CartesianGrid />

          <XAxis
            type="number"
            dataKey="Annual Income (k$)"
            name="Income"
          />
           <YAxis
            type="number"
            dataKey="Spending Score (1-100)"
            name="Spending"
          />

          <Tooltip cursor={{ strokeDasharray: '3 3' }} />

          <Scatter
            name="Customers"
            data={customers}
            fill="#2563eb"
          />

        </ScatterChart>

      </ResponsiveContainer>

    </div>
  )
}

export default ClusterChart