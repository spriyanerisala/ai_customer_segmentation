function InsightsCard({ customers }) {

  const highSpenders = customers.filter(
    customer => customer['Spending Score (1-100)'] > 70
  )

  const lowSpenders = customers.filter(
    customer => customer['Spending Score (1-100)'] < 30
  )

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

      <div className="bg-green-100 p-6 rounded-2xl shadow-lg">

        <h2 className="text-2xl font-bold mb-3">
          High Spending Customers
        </h2>

        <p className="text-4xl font-bold text-green-700">
          {highSpenders.length}
        </p>

        <p className="mt-2 text-gray-700">
          Customers with high purchase behavior.
        </p>

      </div>
       <div className="bg-red-100 p-6 rounded-2xl shadow-lg">

        <h2 className="text-2xl font-bold mb-3">
          Low Spending Customers
        </h2>

        <p className="text-4xl font-bold text-red-700">
          {lowSpenders.length}
        </p>

        <p className="mt-2 text-gray-700">
          Customers with low spending patterns.
        </p>

      </div>

    </div>
  )
}

export default InsightsCard