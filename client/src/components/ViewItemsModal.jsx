import React from 'react';

const boxItems = {
  gourmet: [
    { name: "Artisanal Chocolate Truffles", description: "Handcrafted Belgian chocolate truffles", category: "Chocolate" },
    { name: "Gourmet Coffee Beans", description: "Premium single-origin coffee beans", category: "Beverages" },
    { name: "Organic Honey", description: "Raw wildflower honey from local apiaries", category: "Sweeteners" },
    { name: "Exotic Spice Blend", description: "Curated spice mix from around the world", category: "Spices" },
    { name: "Artisan Cheese Selection", description: "Aged cheeses from small-batch producers", category: "Dairy" },
    { name: "Premium Olive Oil", description: "Extra virgin olive oil from Mediterranean groves", category: "Oils" }
  ],
  beauty: [
    { name: "Hydrating Face Serum", description: "Vitamin C serum for bright, glowing skin", category: "Skincare" },
    { name: "Luxury Makeup Brush Set", description: "Professional-grade makeup brushes", category: "Tools" },
    { name: "Organic Face Mask", description: "Clay mask for deep pore cleansing", category: "Skincare" },
    { name: "Natural Lip Balm", description: "Moisturizing lip balm with natural ingredients", category: "Lip Care" },
    { name: "Aromatherapy Essential Oils", description: "Pure essential oils for relaxation", category: "Wellness" },
    { name: "Silk Pillowcase", description: "Silk pillowcase for hair and skin protection", category: "Accessories" }
  ],
  tech: [
    { name: "Wireless Earbuds", description: "High-quality wireless earbuds with noise cancellation", category: "Audio" },
    { name: "Smartphone Stand", description: "Adjustable phone stand for desk or bedside", category: "Accessories" },
    { name: "Portable Charger", description: "10000mAh power bank for on-the-go charging", category: "Power" },
    { name: "Bluetooth Speaker", description: "Compact waterproof speaker for outdoor use", category: "Audio" },
    { name: "Cable Organizer", description: "Silicone cable management system", category: "Organization" },
    { name: "Screen Protector", description: "Tempered glass screen protector for devices", category: "Protection" }
  ],
  fitness: [
    { name: "Protein Powder", description: "Whey protein isolate for muscle recovery", category: "Nutrition" },
    { name: "Resistance Bands", description: "Set of 5 resistance bands for strength training", category: "Equipment" },
    { name: "Foam Roller", description: "High-density foam roller for muscle recovery", category: "Recovery" },
    { name: "Fitness Tracker", description: "Smart fitness band with heart rate monitor", category: "Technology" },
    { name: "Pre-Workout Supplement", description: "Natural pre-workout formula for energy", category: "Nutrition" },
    { name: "Yoga Mat", description: "Non-slip yoga mat for home workouts", category: "Equipment" }
  ],
  books: [
    { name: "Bestselling Novel", description: "Latest fiction from a top author", category: "Fiction" },
    { name: "Bookmark Set", description: "Handcrafted leather bookmarks", category: "Accessories" },
    { name: "Reading Journal", description: "Beautiful journal for tracking your reading", category: "Stationery" },
    { name: "Book Light", description: "LED book light for nighttime reading", category: "Accessories" },
    { name: "Literary Magazine", description: "Curated collection of short stories and poetry", category: "Magazine" },
    { name: "Book Sleeve", description: "Protective sleeve for your favorite books", category: "Protection" }
  ],
  crafts: [
    { name: "Acrylic Paint Set", description: "24-color acrylic paint set for artists", category: "Painting" },
    { name: "DIY Candle Making Kit", description: "Complete kit for making scented candles", category: "Candles" },
    { name: "Embroidery Hoop Set", description: "Wooden embroidery hoops in various sizes", category: "Embroidery" },
    { name: "Jewelry Making Kit", description: "Beads, wire, and tools for jewelry creation", category: "Jewelry" },
    { name: "Calligraphy Pen Set", description: "Professional calligraphy pens and ink", category: "Calligraphy" },
    { name: "Origami Paper", description: "Colorful origami paper with instructions", category: "Paper Crafts" }
  ]
};

const boxNames = {
  gourmet: "Gourmet Delights",
  beauty: "Beauty Essentials", 
  tech: "Tech Gadgets",
  fitness: "Fitness & Wellness",
  books: "Book Lovers",
  crafts: "Arts & Crafts"
};

const ViewItemsModal = ({ open, onClose, boxType }) => {
  if (!open || !boxType) return null;

  const items = boxItems[boxType] || [];
  const boxName = boxNames[boxType] || boxType;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 max-w-4xl w-full mx-4 max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            {boxName} - Available Items
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>
        
        <div className="mb-6">
          <p className="text-gray-600">
            Each month, you'll receive a curated selection of 4-6 items from this collection. 
            Items are carefully chosen to provide the best experience and value.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                  {item.category}
                </span>
              </div>
              <p className="text-gray-600 text-sm">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-purple-50 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">What's Included:</h3>
          <ul className="text-gray-600 space-y-1">
            <li>• 4-6 carefully curated items each month</li>
            <li>• High-quality products from trusted brands</li>
            <li>• Detailed product information and care instructions</li>
            <li>• Exclusive member-only items and early access</li>
            <li>• Satisfaction guarantee on all items</li>
          </ul>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewItemsModal; 