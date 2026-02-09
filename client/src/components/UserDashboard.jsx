import React from "react";

const UserDashboard = ({ currentUser, userSubscriptions }) => (
  <div className="bg-white border-b border-gray-200 py-4 mt-8">
    <div className="container mx-auto px-4 flex justify-between items-center">
      <h2 className="text-xl font-semibold text-gray-800">
        Welcome back, <span>{currentUser?.name || "User"}</span>!
      </h2>
    </div>
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-xl box-shadow-custom p-6" style={{ boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}>
        <h3 className="text-2xl font-bold mb-4 text-gray-800">Your Subscriptions</h3>
        <div className="space-y-4">
          {userSubscriptions.length === 0 ? (
            <p className="text-gray-600">No active subscriptions yet. Browse our boxes above to get started!</p>
          ) : (
            userSubscriptions.map((sub) => (
              <div key={sub.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-gray-800">{sub.boxName}</h4>
                    <p className="text-sm text-gray-600">Subscribed on {sub.subscribedAt}</p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">Active</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  </div>
);

export default UserDashboard; 