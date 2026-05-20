import { useState } from "react";

function Home() {
  const [activeCard, setActiveCard] = useState(null);

  const cards = [
    {
      title: "High Value Customers",
      desc: "Loyal users with high spending and engagement.",
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "Medium Value Customers",
      desc: "Occasional buyers with moderate activity.",
      color: "from-yellow-400 to-orange-500",
    },
    {
      title: "Low Value Customers",
      desc: "Inactive or low spending users.",
      color: "from-red-400 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700">
          AI Customer Segmentation
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          Click a segment to explore customer insights
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {cards.map((card, index) => (
          <div
            key={index}
            onClick={() => setActiveCard(index)}
            className={`
              cursor-pointer
              p-6 rounded-2xl text-white shadow-lg
              bg-gradient-to-r ${card.color}
              transform transition duration-300
              hover:scale-105
              ${activeCard === index ? "ring-4 ring-blue-500 scale-105" : ""}
            `}
          >
            <h2 className="text-2xl font-bold mb-2">
              {card.title}
            </h2>
            <p className="text-sm opacity-90">
              {card.desc}
            </p>
          </div>
        ))}

      </div>

      {/* Details Panel */}
      {activeCard !== null && (
        <div className="mt-10 bg-white p-6 rounded-2xl shadow-xl text-center max-w-2xl mx-auto">
          <h3 className="text-xl font-bold text-gray-800">
            {cards[activeCard].title}
          </h3>
          <p className="text-gray-600 mt-2">
            This segment shows AI-based clustering results for better marketing targeting and personalized offers.
          </p>
        </div>
      )}

    </div>
  );
}

export default Home;