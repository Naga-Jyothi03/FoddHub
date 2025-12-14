import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "./userSlice";
import { useNavigate } from "react-router-dom";
import Orders from "./Orders";
import ApplyCoupon from "./ApplyCoupon"; // import your coupon component

export default function Profile() {
  const userState = useSelector((state) => state.user);
  const couponState = useSelector((state) => state.coupon);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/");
  };

  const user = userState?.user || null;

  if (!user) {
    return <p className="text-center mt-5">You are not logged in.</p>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Welcome, {user?.name || "User"}</h2>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        <button
          onClick={() => setActiveTab("profile")}
          style={{
            padding: "10px 20px",
            background: activeTab === "profile" ? "#007bff" : "#e0e0e0",
            color: activeTab === "profile" ? "white" : "black",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Profile Info
        </button>

        <button
          onClick={() => setActiveTab("orders")}
          style={{
            padding: "10px 20px",
            background: activeTab === "orders" ? "#007bff" : "#e0e0e0",
            color: activeTab === "orders" ? "white" : "black",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Orders
        </button>

        <button
          onClick={() => setActiveTab("coupons")}
          style={{
            padding: "10px 20px",
            background: activeTab === "coupons" ? "#007bff" : "#e0e0e0",
            color: activeTab === "coupons" ? "white" : "black",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Coupons
        </button>
      </div>

      {/* Tab Content */}
      <div
        style={{
          marginTop: "20px",
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "5px",
        }}
      >
        {activeTab === "profile" && (
          <div>
            <h3>Profile Info</h3>
            <p>
              <strong>Name:</strong> {user?.name || "Not Provided"}
            </p>
            <p>
              <strong>Email:</strong> {user?.email || "Not Provided"}
            </p>
            <p>
              <strong>Phone:</strong> {user?.phone || "Not Provided"}
            </p>
          </div>
        )}

        {activeTab === "orders" && <Orders />}

        {activeTab === "coupons" && (
          <div>
            <h3>Coupons</h3>
            <ApplyCoupon />
            <div style={{ marginTop: "20px" }}>
              {couponState?.applied ? (
                <p>
                  <strong>Code:</strong> {couponState.code} <br />
                  <strong>Discount:</strong> {couponState.discount}%
                </p>
              ) : (
                <p>No coupon applied</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        style={{
          background: "red",
          color: "white",
          padding: "10px 20px",
          marginTop: "20px",
          borderRadius: "5px",
          cursor: "pointer",
          border: "none",
        }}
      >
        Logout
      </button>
    </div>
  );
}
