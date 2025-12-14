import React, { useState, useEffect } from "react";
import "./Home.css";
import { addToCart } from "./store";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const offers = [
  { id: 1, img: "/images/offers1.jpg" },
  { id: 2, img: "/images/offers2.jpg" },
  { id: 3, img: "/images/offers3.jpg" },
  { id: 4, img: "/images/offers4.jpg" }
];

const Home = () => {
  const dispatch = useDispatch();

  const [index, setIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  // Auto slide offers
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % offers.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const products = [
    { id: 1, name: "Cheese Pizza", price: 199, img: "/images/image1.jpg" },
    { id: 2, name: "Veg Burger", price: 99, img: "/images/image2.jpg" },
    { id: 3, name: "Chicken Biryani", price: 249, img: "/images/image3.jpg" },
    { id: 4, name: "Chocolate Cake", price: 149, img: "/images/image4.jpg" },

    { id: 5, name: "French Fries", price: 79, img: "/images/image5.jpg" },
    { id: 6, name: "Paneer Pakoda", price: 129, img: "/images/image6.jpg" },

    { id: 7, name: "Grilled Chicken", price: 299, img: "/images/image7.jpg" },
    { id: 8, name: "Chicken Shawarma", price: 179, img: "/images/image8.jpg" },

    { id: 9, name: "Veg Fried Rice", price: 139, img: "/images/image9.jpg" },
    { id: 10, name: "Paneer Butter Masala", price: 219, img: "/images/image10.jpg" },

    { id: 11, name: "Cold Coffee", price: 89, img: "/images/image11.jpg" },
    { id: 12, name: "Fresh Lime Soda", price: 69, img: "/images/image12.jpg" },

    { id: 13, name: "Ice Cream Sundae", price: 119, img: "/images/image13.jpg" },
    { id: 14, name: "Gulab Jamun", price: 99, img: "/images/image14.jpg" },
    { id: 15, name: "Chicken Shawarma", price: 179, img: "/images/image8.jpg" },
  ];

  // 🔍 Search filter
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Fast Delivery in 10 Minutes</h1>
          <p>Fresh food, trusted restaurants, quick delivery.</p>

          {/* ACTIVE SEARCH BAR */}
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for food or restaurants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button>Search</button>
          </div>
        </div>
      </div>

      {/* OFFERS */}
      <h2 className="section-title">🔥 Today's Offers</h2>
      <div className="offer-single-wrapper">
        <div className="offer-single animated-offer">
          <img src={offers[index].img} alt="offer" />
        </div>
      </div>

      {/* PRODUCTS */}
      <h2 className="section-title">Popular Near You</h2>

      <div className="food-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div key={item.id} className="food-card">
              <img src={item.img} alt={item.name} />
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>

              <button
                className="add-btn"
                onClick={() => {
                  dispatch(addToCart(item));
                  toast.success(`${item.name} added to cart`);
                }}
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p className="no-results">No items found 😕</p>
        )}
      </div>
    </div>
  );
};

export default Home;
