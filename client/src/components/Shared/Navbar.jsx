import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ isLoggedIn, currentUser, onLogin, onSignup, onLogout, onAdminClick }) => (
  <nav className="gradient-bg text-white p-4 sticky top-0 z-50">
    <div className="container mx-auto flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold hover:text-purple-200 transition">
        📦 Boxify
      </Link>
      
      <div className="hidden md:flex space-x-6">
        <Link to="/" className="hover:text-purple-200 transition">Home</Link>
        <Link to="/about" className="hover:text-purple-200 transition">About</Link>
        <Link to="/contact" className="hover:text-purple-200 transition">Contact</Link>
      </div>
      
      <div className="space-x-4 flex items-center">
        {isLoggedIn && currentUser?.isAdmin && (
          <button
            onClick={onAdminClick}
            className="bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-yellow-500 transition mr-2"
          >
            Admin
          </button>
        )}
        {isLoggedIn ? (
          <>
            <span className="text-white">Welcome, {currentUser?.name}!</span>
            <button
              onClick={onLogout}
              className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              onClick={onLogin}
              className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Login
            </button>
            <button
              onClick={onSignup}
              className="border border-white px-4 py-2 rounded-lg font-medium hover:bg-white hover:text-purple-600 transition"
            >
              Sign Up
            </button>
          </>
        )}
      </div>
    </div>
  </nav>
);

export default Navbar; 