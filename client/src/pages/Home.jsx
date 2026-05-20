function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col items-center justify-center px-6">

      {/* HERO SECTION */}
      <div className="text-center max-w-3xl">

        <h1 className="text-5xl font-bold text-blue-700 mb-6">
          AI Customer Segmentation
        </h1>

        <p className="text-gray-600 text-lg leading-relaxed">
          A smart AI-powered analytics platform that groups customers based on
          their behavior, income, and spending patterns using Machine Learning.
        </p>

        <p className="mt-4 text-gray-500">
          Understand your customers better, improve marketing strategies, and
          make data-driven business decisions with ease.
        </p>

      </div>

      {/* FEATURES */}
      <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-5xl w-full">

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
          <h2 className="text-xl font-bold text-blue-600 mb-2">
            📊 Smart Clustering
          </h2>
          <p className="text-gray-600">
            Automatically groups customers into meaningful segments.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
          <h2 className="text-xl font-bold text-green-600 mb-2">
            ⚡ Fast Insights
          </h2>
          <p className="text-gray-600">
            Get quick understanding of customer behavior patterns.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
          <h2 className="text-xl font-bold text-purple-600 mb-2">
            📈 Business Growth
          </h2>
          <p className="text-gray-600">
            Improve targeting and marketing efficiency using AI insights.
          </p>
        </div>

      </div>

      {/* FOOTER NOTE */}
      <div className="mt-16 text-gray-400 text-sm">
        Powered by Machine Learning • K-Means Clustering • React + Flask
      </div>

    </div>
  );
}

export default Home;