import React, { useState, useEffect } from "react";
import axios from "axios";

const boxNames = {
  gourmet: "Gourmet Delights",
  beauty: "Beauty Essentials",
  tech: "Tech Gadgets",
  fitness: "Fitness & Wellness",
  books: "Book Lovers",
  crafts: "Arts & Crafts",
};

const SubscriptionModal = ({ open, onClose, boxType, onSubscribe }) => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    plan: "",
    preferences: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) {
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        plan: "",
        preferences: "",
      });
      setError("");
    }
  }, [open]);

  if (!open) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      console.log('Submitting subscription data:', { ...form, boxType });
      
      const response = await axios.post("/api/subscriptions", { ...form, boxType });
      console.log('Subscription response:', response.data);
      
      onSubscribe(form);
    } catch (err) {
      console.error('Subscription error:', err);
      console.error('Error response:', err.response?.data);
      
      const errorMessage = err.response?.data?.error || err.response?.data?.details || 'Failed to subscribe. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 max-w-lg w-full mx-4 max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Subscribe to <span>{boxNames[boxType]}</span>
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">First Name</label>
              <input
                type="text"
                name="firstName"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
                value={form.firstName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Last Name</label>
              <input
                type="text"
                name="lastName"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
                value={form.lastName}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
              value={form.email}
              onChange={handleChange}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
            <input
              type="tel"
              name="phone"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
              value={form.phone}
              onChange={handleChange}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Shipping Address</label>
            <textarea
              name="address"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 h-24"
              placeholder="Enter your full address"
              value={form.address}
              onChange={handleChange}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-2">Subscription Plan</label>
            <select
              name="plan"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
              value={form.plan}
              onChange={handleChange}
            >
              <option value="">Select a plan</option>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly (5% off)</option>
              <option value="annual">Annual (15% off)</option>
            </select>
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 font-medium mb-2">Special Preferences (Optional)</label>
            <textarea
              name="preferences"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500 h-20"
              placeholder="Any allergies, preferences, or special requests?"
              value={form.preferences}
              onChange={handleChange}
            />
          </div>
          <div className="bg-purple-50 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-600 mb-2">
              <strong>Demo Notice:</strong> This is a sample subscription form. In a real application, this would process payment and create your subscription.
            </p>
          </div>
          {error && <div className="text-red-500 mb-4">{error}</div>}
          <button type="submit" className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition" disabled={loading}>
            {loading ? "Submitting..." : "Complete Subscription"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubscriptionModal; 