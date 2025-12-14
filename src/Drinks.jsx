import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchDrinks } from "./store";
import { toast } from "react-toastify";


function Drinks() {
  const dispatch = useDispatch();
  const drinksItems = useSelector((state) => state.drinks.drinksItems);

  useEffect(() => {
    dispatch(fetchDrinks());
  }, []);

  const itemPerPage = 4;
  const totalPages = Math.ceil(drinksItems.length / itemPerPage);
  const [currentPage, setCurrentPage] = useState(1);

  const startIndex = (currentPage - 1) * itemPerPage;
  const currentItems = drinksItems.slice(startIndex, startIndex + itemPerPage);

  const drinksList = currentItems.map((item) => (
    <div className="col-md-3 mb-4" key={item.id}>
      <div className="card shadow drinks-card">
        <img
          src={`http://localhost:3000/${item.ImageUrl}`}
          alt={item.name}
          className="card-img-top drinks-img"
        />

        <div className="card-body text-center">
          <h5 className="card-title">{item.name}</h5>
          <p className="card-text text-muted">{item.description}</p>
          <h6 className="text-success">₹ {item.price}</h6>

          <div className="mb-2">
            {Array.from({ length: 5 }, (_, i) => (
              <span className="text-warning rating-star" key={i}>★</span>
            ))}
          </div>

          <button
            className="btn btn-success w-100 mt-2 btn-hover"
            onClick={() => {dispatch(addToCart(item))
              toast.success(`Product ${item.name} added successfully...`);
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  ));

  return (
    <>
      <h1 className="text-center my-4">Drinks Menu</h1>

      <div className="container">
        <div className="row">{drinksList}</div>
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-center my-4">
        <button
          className="btn btn-primary mx-2"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className="btn btn-outline-primary mx-1"
            style={{ fontWeight: currentPage === i + 1 ? "bold" : "normal" }}
          >
            {i + 1}
          </button>
        ))}

        <button
          className="btn btn-primary mx-2"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </button>
      </div>

      {/* Inline CSS */}
      <style>
        {`
        .drinks-card {
          transition: transform 0.3s, box-shadow 0.3s;
          cursor: pointer;
        }
        .drinks-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.3);
        }
        .drinks-img {
          height: 200px;
          object-fit: cover;
          transition: transform 0.3s;
        }
        .drinks-img:hover {
          transform: scale(1.05);
        }
        .btn-hover:hover {
          background-color: #007bffcc;
          transform: scale(1.05);
        }
        .rating-star:hover {
          transform: scale(1.2);
        }
        `}
      </style>
    </>
  );
}

export default Drinks;
