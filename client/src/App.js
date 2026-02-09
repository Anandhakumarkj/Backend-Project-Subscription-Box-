import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { loginUser, registerUser } from "./services/authService";
import Navbar from "./components/Shared/Navbar";
import Footer from "./components/Shared/Footer";
import HeroSection from "./components/HeroSection";
import SubscriptionBoxes from "./components/SubscriptionBoxes";
import LoginModal from "./components/Auth/LoginModal";
import SignupModal from "./components/Auth/SignupModal";
import SubscriptionModal from "./components/SubscriptionModal";
import ViewItemsModal from "./components/ViewItemsModal";
import SuccessMessage from "./components/SuccessMessage";
import UserDashboard from "./components/UserDashboard";
import About from "./components/Pages/About";
import Contact from "./components/Pages/Contact";
import AdminDashboardModal from "./components/AdminDashboardModal";

function App() {
  // Modal and user state
  const [modal, setModal] = useState(null); // 'login', 'signup', 'subscribe', 'viewItems', or null
  const [boxType, setBoxType] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userSubscriptions, setUserSubscriptions] = useState([]);
  const [success, setSuccess] = useState("");
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  // Check for existing user session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setIsLoggedIn(true);
      setCurrentUser(user);
    }
  }, []);

  // Modal handlers
  const showLogin = () => setModal("login");
  const showSignup = () => setModal("signup");
  const showSubscription = (type) => {
    if (!isLoggedIn) {
      setSuccess("Please login first to subscribe to a box!");
      setModal("login");
      return;
    }
    setBoxType(type);
    setModal("subscribe");
  };
  const showViewItems = (type) => {
    setBoxType(type);
    setModal("viewItems");
  };
  const closeModal = () => setModal(null);

  // Auth handlers - Simplified authentication
  const handleLogin = async (email, password) => {
    try {
      const user = await loginUser(email, password);
      setIsLoggedIn(true);
      setCurrentUser(user);
      setSuccess("Successfully logged in!");
      closeModal();
    } catch (err) {
      setSuccess("");
      alert(err.message || "Login failed");
    }
  };

  const handleSignup = async (name, email, password) => {
    try {
      const user = await registerUser(name, email, password);
      setIsLoggedIn(true);
      setCurrentUser(user);
      setSuccess("Account created successfully!");
      closeModal();
    } catch (err) {
      setSuccess("");
      alert(err.message || "Registration failed");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setUserSubscriptions([]);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setSuccess("Successfully logged out!");
  };

  // Subscription handler
  const handleSubscribe = (subscriptionData) => {
    const boxNames = {
      gourmet: "Gourmet Delights",
      beauty: "Beauty Essentials",
      tech: "Tech Gadgets",
      fitness: "Fitness & Wellness",
      books: "Book Lovers",
      crafts: "Arts & Crafts",
    };
    setUserSubscriptions([
      ...userSubscriptions,
      {
        id: Date.now(),
        boxType: boxType,
        boxName: boxNames[boxType],
        subscribedAt: new Date().toLocaleDateString(),
      },
    ]);
    setSuccess(`Successfully subscribed to ${boxNames[boxType]}!`);
    closeModal();
  };

  // Home page component
  const HomePage = () => (
    <>
      <HeroSection onExplore={() => document.getElementById("boxes").scrollIntoView({ behavior: "smooth" })} />
      <SubscriptionBoxes onSubscribe={showSubscription} onViewItems={showViewItems} />
      {isLoggedIn && (
        <UserDashboard
          currentUser={currentUser}
          userSubscriptions={userSubscriptions}
        />
      )}
    </>
  );

  return (
    <Router>
      <div className="bg-gray-50 min-h-screen flex flex-col">
        <Navbar
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
          onLogin={showLogin}
          onSignup={showSignup}
          onLogout={handleLogout}
          onAdminClick={() => setAdminModalOpen(true)}
        />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />

        <LoginModal
          open={modal === "login"}
          onClose={closeModal}
          onLogin={handleLogin}
          onShowSignup={() => setModal("signup")}
        />
        <SignupModal
          open={modal === "signup"}
          onClose={closeModal}
          onSignup={handleSignup}
          onShowLogin={() => setModal("login")}
        />
        <SubscriptionModal
          open={modal === "subscribe"}
          onClose={closeModal}
          boxType={boxType}
          onSubscribe={handleSubscribe}
        />
        <ViewItemsModal
          open={modal === "viewItems"}
          onClose={closeModal}
          boxType={boxType}
        />
        <SuccessMessage
          message={success}
          onClose={() => setSuccess("")}
        />
        <AdminDashboardModal
          open={adminModalOpen}
          onClose={() => setAdminModalOpen(false)}
          token={localStorage.getItem('token')}
        />
      </div>
    </Router>
  );
}

export default App; 