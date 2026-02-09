import React from "react";

const boxes = [
  {
    type: "gourmet",
    emoji: "🍯",
    title: "Gourmet Delights",
    desc: "Artisanal foods, exotic spices, and gourmet treats from around the world.",
    price: "$29.99/month",
    gradient: "from-orange-400 to-red-500",
  },
  {
    type: "beauty",
    emoji: "💄",
    title: "Beauty Essentials",
    desc: "Premium skincare, makeup, and beauty tools from top brands.",
    price: "$24.99/month",
    gradient: "from-pink-400 to-purple-500",
  },
  {
    type: "tech",
    emoji: "📱",
    title: "Tech Gadgets",
    desc: "Latest gadgets, accessories, and innovative tech products.",
    price: "$39.99/month",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    type: "fitness",
    emoji: "💪",
    title: "Fitness & Wellness",
    desc: "Protein supplements, workout gear, and wellness products for active lifestyle.",
    price: "$34.99/month",
    gradient: "from-green-400 to-teal-500",
  },
  {
    type: "books",
    emoji: "📚",
    title: "Book Lovers",
    desc: "Curated books, bookmarks, and literary accessories for avid readers.",
    price: "$19.99/month",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    type: "crafts",
    emoji: "🎨",
    title: "Arts & Crafts",
    desc: "Creative supplies, DIY kits, and artistic tools for craft enthusiasts.",
    price: "$27.99/month",
    gradient: "from-purple-400 to-pink-500",
  },
];

const SubscriptionBoxes = ({ onSubscribe, onViewItems }) => (
  <section id="boxes" className="py-16">
    <div className="container mx-auto px-4">
      <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Choose Your Box</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {boxes.map((box) => (
          <div
            key={box.type}
            className="bg-white rounded-xl box-shadow-custom overflow-hidden"
            style={{ boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}
          >
            <div className={`h-48 bg-gradient-to-br ${box.gradient} flex items-center justify-center`}>
              <span className="text-6xl">{box.emoji}</span>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3 text-gray-800">{box.title}</h3>
              <p className="text-gray-600 mb-4">{box.desc}</p>
              <div className="text-3xl font-bold text-purple-600 mb-4">{box.price}</div>
              <div className="space-y-3">
                <button
                  onClick={() => onSubscribe(box.type)}
                  className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
                >
                  Subscribe Now
                </button>
                <button
                  onClick={() => onViewItems(box.type)}
                  className="w-full border-2 border-purple-600 text-purple-600 py-3 rounded-lg font-semibold hover:bg-purple-50 transition"
                >
                  View Items
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SubscriptionBoxes; 