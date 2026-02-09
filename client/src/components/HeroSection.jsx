import React from "react";

const HeroSection = ({ onExplore }) => (
  <section className="gradient-bg text-white py-20">
    <div className="container mx-auto text-center px-4">
      <h1 className="text-5xl font-bold mb-6">Discover Amazing Subscription Boxes</h1>
      <p className="text-xl mb-8 max-w-2xl mx-auto">
        Curated experiences delivered to your door every month. From gourmet snacks to beauty products, find your perfect box.
      </p>
      <button
        onClick={onExplore}
        className="bg-white text-purple-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition"
      >
        Explore Boxes
      </button>
    </div>
  </section>
);

export default HeroSection; 