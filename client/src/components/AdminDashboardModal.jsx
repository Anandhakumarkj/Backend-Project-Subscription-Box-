import React, { useEffect, useState } from 'react';
import api from '../services/api';

const AdminDashboardModal = ({ open, onClose, token }) => {
  const [orders, setOrders] = useState([]);
  const [boxes, setBoxes] = useState([]);
  const [newBox, setNewBox] = useState({ type: '', emoji: '', title: '', desc: '', price: '', gradient: '', items: [] });
  const [boxItem, setBoxItem] = useState({ name: '', description: '', category: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (open) {
      fetchOrders();
      fetchBoxes();
    }
    // eslint-disable-next-line
  }, [open]);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/admin/orders', { headers: { Authorization: `Bearer ${token}` } });
      setOrders(res.data);
    } catch (err) {
      setError('Failed to fetch orders');
    }
  };

  const fetchBoxes = async () => {
    try {
      const res = await api.get('/boxes'); // You may need to create this endpoint or fetch from static data
      setBoxes(res.data);
    } catch (err) {
      setBoxes([]); // fallback
    }
  };

  const handleAddBox = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await api.post('/admin/boxes', newBox, { headers: { Authorization: `Bearer ${token}` } });
      setSuccess('Box added!');
      setNewBox({ type: '', emoji: '', title: '', desc: '', price: '', gradient: '', items: [] });
      fetchBoxes();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add box');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBox = async (type) => {
    if (!window.confirm('Are you sure you want to delete this box?')) return;
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await api.delete(`/admin/boxes/${type}`, { headers: { Authorization: `Bearer ${token}` } });
      setSuccess('Box deleted!');
      fetchBoxes();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete box');
    } finally {
      setLoading(false);
    }
  };

  const handleAddItemToBox = (e) => {
    e.preventDefault();
    if (!boxItem.name) return;
    setNewBox({ ...newBox, items: [...(newBox.items || []), boxItem] });
    setBoxItem({ name: '', description: '', category: '' });
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-8 max-w-5xl w-full mx-4 max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
        </div>
        {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}
        {success && <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">{success}</div>}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-2">All Orders</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200">
              <thead>
                <tr>
                  <th className="px-4 py-2 border">User</th>
                  <th className="px-4 py-2 border">Email</th>
                  <th className="px-4 py-2 border">Box</th>
                  <th className="px-4 py-2 border">Order Date</th>
                  <th className="px-4 py-2 border">Details</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, idx) => (
                  <tr key={order._id || idx} className="border-t">
                    <td className="px-4 py-2 border">{order.user?.name}</td>
                    <td className="px-4 py-2 border">{order.user?.email}</td>
                    <td className="px-4 py-2 border">{order.boxName}</td>
                    <td className="px-4 py-2 border">{new Date(order.orderedAt).toLocaleString()}</td>
                    <td className="px-4 py-2 border text-xs">
                      <pre className="whitespace-pre-wrap">{JSON.stringify(order.orderDetails, null, 2)}</pre>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr><td colSpan={5} className="text-center py-4">No orders found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-2">Manage Boxes</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-2">Existing Boxes</h4>
              <ul className="space-y-2">
                {boxes.map((box) => (
                  <li key={box.type} className="flex items-center justify-between border-b pb-2">
                    <span>{box.emoji} <b>{box.title}</b> ({box.type})</span>
                    <button
                      onClick={() => handleDeleteBox(box.type)}
                      className="ml-4 text-red-600 hover:underline text-sm"
                      disabled={loading}
                    >
                      Delete
                    </button>
                  </li>
                ))}
                {boxes.length === 0 && <li>No boxes found.</li>}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Add New Box</h4>
              <form onSubmit={handleAddBox} className="space-y-2">
                <input type="text" placeholder="Type (unique)" value={newBox.type} onChange={e => setNewBox({ ...newBox, type: e.target.value })} className="w-full border px-2 py-1 rounded" required />
                <input type="text" placeholder="Emoji" value={newBox.emoji} onChange={e => setNewBox({ ...newBox, emoji: e.target.value })} className="w-full border px-2 py-1 rounded" />
                <input type="text" placeholder="Title" value={newBox.title} onChange={e => setNewBox({ ...newBox, title: e.target.value })} className="w-full border px-2 py-1 rounded" required />
                <input type="text" placeholder="Description" value={newBox.desc} onChange={e => setNewBox({ ...newBox, desc: e.target.value })} className="w-full border px-2 py-1 rounded" required />
                <input type="text" placeholder="Price (e.g. $29.99/month)" value={newBox.price} onChange={e => setNewBox({ ...newBox, price: e.target.value })} className="w-full border px-2 py-1 rounded" required />
                <input type="text" placeholder="Gradient (e.g. from-orange-400 to-red-500)" value={newBox.gradient} onChange={e => setNewBox({ ...newBox, gradient: e.target.value })} className="w-full border px-2 py-1 rounded" />
                <div className="border p-2 rounded bg-gray-50">
                  <div className="font-semibold mb-1">Add Items to Box</div>
                  <form onSubmit={handleAddItemToBox} className="flex flex-col md:flex-row gap-2 mb-2">
                    <input type="text" placeholder="Item Name" value={boxItem.name} onChange={e => setBoxItem({ ...boxItem, name: e.target.value })} className="border px-2 py-1 rounded flex-1" />
                    <input type="text" placeholder="Description" value={boxItem.description} onChange={e => setBoxItem({ ...boxItem, description: e.target.value })} className="border px-2 py-1 rounded flex-1" />
                    <input type="text" placeholder="Category" value={boxItem.category} onChange={e => setBoxItem({ ...boxItem, category: e.target.value })} className="border px-2 py-1 rounded flex-1" />
                    <button type="submit" className="bg-purple-600 text-white px-3 py-1 rounded">Add</button>
                  </form>
                  <ul className="text-xs space-y-1">
                    {(newBox.items || []).map((item, idx) => (
                      <li key={idx}>{item.name} - {item.category} <span className="text-gray-400">{item.description}</span></li>
                    ))}
                  </ul>
                </div>
                <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded font-semibold mt-2" disabled={loading}>Add Box</button>
              </form>
            </div>
          </div>
        </div>
        <div className="text-right">
          <button onClick={onClose} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition">Close</button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardModal;