/* eslint-disable no-useless-assignment */
import { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import ClusterChart from '../components/ClusterChart'

function Dashboard() {

  const API_URL = import.meta.env.VITE_BACKEND_URL;

  const [customers, setCustomers] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('high')

  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)

  const fileInputRef = useRef(null)

  // =========================
  // LOAD DEFAULT DATA
  // =========================
  useEffect(() => {
    axios.get(`${API_URL}/clusters`)
      .then((res) => {
        console.log("API DATA:", res.data)
        setCustomers(res.data.result || [])
      })
      .catch((err) => console.log(err))
  }, [])

  // =========================
  // UPLOAD FILE
  // =========================
  const handleUpload = async () => {

    if (!file) {
      alert("Please select a CSV file")
      return
    }

    const formData = new FormData()
    formData.append("file", file)

    setLoading(true)

    try {
      const res = await axios.post(
        `${API_URL}/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      )

      setCustomers(res.data.result || [])

    } catch (err) {
      console.log(err)
      alert("Upload failed")
    }

    setLoading(false)
  }

  // =========================
  // CLEAR DATA
  // =========================
  const handleClear = () => {
    setCustomers([])
    setFile(null)
    setSelectedCategory('high')

    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // =========================
  // SAFE DATA
  // =========================
  const safeCustomers = Array.isArray(customers) ? customers : []

  // =========================
  // FILTERS
  // =========================
  const highSpenders = safeCustomers.filter(
    customer => customer['Spending Score (1-100)'] > 70
  )

  const mediumSpenders = safeCustomers.filter(
    customer =>
      customer['Spending Score (1-100)'] >= 30 &&
      customer['Spending Score (1-100)'] <= 70
  )

  const lowSpenders = safeCustomers.filter(
    customer => customer['Spending Score (1-100)'] < 30
  )

  let displayedCustomers = []

  if (selectedCategory === 'high') {
    displayedCustomers = highSpenders
  } else if (selectedCategory === 'medium') {
    displayedCustomers = mediumSpenders
  } else {
    displayedCustomers = lowSpenders
  }

  return (
    <div className="p-10 bg-gray-100 min-h-screen">

      {/* HEADER */}
      <h1 className="text-4xl font-bold mb-6">
        Customer Analytics Dashboard
      </h1>

      {/* UPLOAD SECTION */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8 flex gap-4 items-center">

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          onClick={handleUpload}
          className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-700"
        >
          {loading ? "Processing..." : "Upload CSV"}
        </button>

        {/* CLEAR BUTTON */}
        <button
          onClick={handleClear}
          className="bg-gray-600 text-white px-6 py-2 rounded-xl hover:bg-gray-700"
        >
          Clear
        </button>

      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        <div className="bg-blue-500 text-white p-6 rounded-2xl shadow-xl">
          <h2>Total Customers</h2>
          <p className="text-4xl font-bold">{safeCustomers.length}</p>
        </div>

        <div className="bg-green-500 text-white p-6 rounded-2xl shadow-xl">
          <h2>High Spending</h2>
          <p className="text-4xl font-bold">{highSpenders.length}</p>
        </div>

        <div className="bg-yellow-500 text-white p-6 rounded-2xl shadow-xl">
          <h2>Medium Spending</h2>
          <p className="text-4xl font-bold">{mediumSpenders.length}</p>
        </div>

        <div className="bg-red-500 text-white p-6 rounded-2xl shadow-xl">
          <h2>Low Spending</h2>
          <p className="text-4xl font-bold">{lowSpenders.length}</p>
        </div>

      </div>

      {/* CHART */}
      <div className="mb-10">
        <ClusterChart customers={safeCustomers} />
      </div>

      {/* CATEGORY BUTTONS */}
      <div className="flex gap-4 mb-8 flex-wrap">

        <button
          onClick={() => setSelectedCategory('high')}
          className="bg-green-500 text-white px-6 py-3 rounded-xl font-bold"
        >
          High Customers
        </button>

        <button
          onClick={() => setSelectedCategory('medium')}
          className="bg-yellow-500 text-white px-6 py-3 rounded-xl font-bold"
        >
          Medium Customers
        </button>

        <button
          onClick={() => setSelectedCategory('low')}
          className="bg-red-500 text-white px-6 py-3 rounded-xl font-bold"
        >
          Low Customers
        </button>

      </div>

      {/* TABLE */}
      <div className="bg-white p-6 rounded-2xl shadow-xl overflow-x-auto">

        <h2 className="text-3xl font-bold mb-6">
          {selectedCategory.toUpperCase()} Spending Customers
        </h2>

        <table className="w-full border-collapse">

          <thead>
            <tr className="bg-blue-600 text-white">
              <th>ID</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Income</th>
              <th>Spending</th>
              <th>Cluster</th>
            </tr>
          </thead>

          <tbody>
            {displayedCustomers.map((customer, index) => (
              <tr key={index} className="border-b hover:bg-gray-100">

                <td className="text-center">{customer.CustomerID}</td>
                <td className="text-center">{customer.Gender}</td>
                <td className="text-center">{customer.Age}</td>
                <td className="text-center">
                  {customer['Annual Income (k$)']}
                </td>
                <td className="text-center font-bold">
                  {customer['Spending Score (1-100)']}
                </td>
                <td className="text-center text-blue-600 font-bold">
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