/* eslint-disable no-useless-assignment */
import { useEffect, useState } from 'react'
import axios from 'axios'

import ClusterChart from '../components/ClusterChart'

function Dashboard() {

  const [customers, setCustomers] = useState([])

  const [selectedCategory, setSelectedCategory] =
    useState('high')
const API_URL = import.meta.env.VITE_BACKEND_URL;
  useEffect(() => {

    axios
      .get(`${API_URL }/clusters`)
      .then((res) => {

        setCustomers(res.data)

      })

  }, [])

  // High Spending
  const highSpenders = customers.filter(
    customer => customer['Spending Score (1-100)'] > 70
  )

  // Medium Spending
  const mediumSpenders = customers.filter(
    customer =>
      customer['Spending Score (1-100)'] >= 30 &&
      customer['Spending Score (1-100)'] <= 70
  )

  // Low Spending
  const lowSpenders = customers.filter(
    customer => customer['Spending Score (1-100)'] < 30
  )

  // Dynamic Data
  let displayedCustomers = []

  if (selectedCategory === 'high') {
    displayedCustomers = highSpenders
  }

  else if (selectedCategory === 'medium') {
    displayedCustomers = mediumSpenders
  }

  else {
    displayedCustomers = lowSpenders
  }

  return (

    <div className="
      p-10
      bg-gray-100
      min-h-screen
    ">

      {/* Heading */}

      <h1 className="
        text-4xl
        font-bold
        mb-10
      ">
        Customer Analytics Dashboard
      </h1>

      {/* Summary Cards */}

      <div className="
        grid
        grid-cols-1
        md:grid-cols-4
        gap-6
        mb-10
      ">

        <div className="
          bg-blue-500
          text-white
          p-6
          rounded-2xl
          shadow-xl
        ">

          <h2 className="text-2xl font-bold">
            Total Customers
          </h2>

          <p className="
            text-5xl
            font-bold
            mt-4
          ">
            {customers.length}
          </p>

        </div>

        <div className="
          bg-green-500
          text-white
          p-6
          rounded-2xl
          shadow-xl
        ">

          <h2 className="text-2xl font-bold">
            High Spending
          </h2>

          <p className="
            text-5xl
            font-bold
            mt-4
          ">
            {highSpenders.length}
          </p>

        </div>

        <div className="
          bg-yellow-500
          text-white
          p-6
          rounded-2xl
          shadow-xl
        ">

          <h2 className="text-2xl font-bold">
            Medium Spending
          </h2>

          <p className="
            text-5xl
            font-bold
            mt-4
          ">
            {mediumSpenders.length}
          </p>

        </div>

        <div className="
          bg-red-500
          text-white
          p-6
          rounded-2xl
          shadow-xl
        ">

          <h2 className="text-2xl font-bold">
            Low Spending
          </h2>

          <p className="
            text-5xl
            font-bold
            mt-4
          ">
            {lowSpenders.length}
          </p>

        </div>

      </div>

      {/* Chart */}

      <div className="mb-10">
        <ClusterChart customers={customers} />
      </div>

      {/* Buttons */}

      <div className="
        flex
        gap-4
        mb-8
        flex-wrap
      ">

        <button
          onClick={() =>
            setSelectedCategory('high')
          }
          className="
            bg-green-500
            hover:bg-green-600
            text-white
            px-6
            py-3
            rounded-xl
            font-bold
            shadow-lg
          "
        >
          High Customers
        </button>

        <button
          onClick={() =>
            setSelectedCategory('medium')
          }
          className="
            bg-yellow-500
            hover:bg-yellow-600
            text-white
            px-6
            py-3
            rounded-xl
            font-bold
            shadow-lg
          "
        >
          Medium Customers
        </button>

        <button
          onClick={() =>
            setSelectedCategory('low')
          }
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            px-6
            py-3
            rounded-xl
            font-bold
            shadow-lg
          "
        >
          Low Customers
        </button>

      </div>

      {/* Dynamic Table */}

      <div className="
        bg-white
        p-6
        rounded-2xl
        shadow-xl
        overflow-x-auto
      ">

        <h2 className="
          text-3xl
          font-bold
          mb-6
        ">

          {selectedCategory === 'high' &&
            'High Spending Customers'}

          {selectedCategory === 'medium' &&
            'Medium Spending Customers'}

          {selectedCategory === 'low' &&
            'Low Spending Customers'}

        </h2>

        <table className="
          w-full
          border-collapse
        ">

          <thead>

            <tr className="bg-blue-600 text-white">

              <th className="p-3">ID</th>
              <th className="p-3">Gender</th>
              <th className="p-3">Age</th>
              <th className="p-3">Income</th>
              <th className="p-3">Spending</th>
              <th className="p-3">Cluster</th>

            </tr>

          </thead>

          <tbody>

            {displayedCustomers.map(
              (customer, index) => (

              <tr
                key={index}
                className="
                  border-b
                  hover:bg-gray-100
                "
              >

                <td className="p-3 text-center">
                  {customer.CustomerID}
                </td>

                <td className="p-3 text-center">
                  {customer.Gender}
                </td>

                <td className="p-3 text-center">
                  {customer.Age}
                </td>

                <td className="p-3 text-center">
                  {customer['Annual Income (k$)']}
                </td>

                <td className="
                  p-3
                  text-center
                  font-bold
                ">
                  {customer['Spending Score (1-100)']}
                </td>

                <td className="
                  p-3
                  text-center
                  text-blue-600
                  font-bold
                ">
                  {customer.Cluster}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  )
}

export default Dashboard