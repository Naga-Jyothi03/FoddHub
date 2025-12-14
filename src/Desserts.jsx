import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchDesserts } from "./store";
import { toast } from "react-toastify";


function Desserts() {
  const dispatch = useDispatch();
  const dessertsItems = useSelector((state) => state.desserts.dessertsItems);

  useEffect(() => {
    dispatch(fetchDesserts());
  }, []);

  const itemsPerPage = 4;
  const totalPages = Math.ceil(dessertsItems.length / itemsPerPage);
  const [currentPage, setCurrentPage] = useState(1);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = dessertsItems.slice(startIndex, startIndex + itemsPerPage);

  const dessertList = currentItems.map((item) => (
    <div className="col-md-3 mb-4" key={item.id}>
      <div className="card shadow dessert-card">
        <img
          src={`http://localhost:3000/${item.ImageUrl}`}
          className="card-img-top dessert-img"
          alt={item.name}
        />

        <div className="card-body text-center">
          <h5 className="card-title">{item.name}</h5>
          <p className="text-muted">{item.description}</p>
          <h6 className="text-success">₹ {item.price}</h6>

          {/* Rating */}
          <div>
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="text-warning rating-star">★</span>
            ))}
          </div>

          <button
            className="btn btn-success w-100 mt-2 btn-hover"
            onClick={() =>{ dispatch(addToCart(item))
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
      <h1 className="text-center my-4">Desserts Menu</h1>

      <div className="container">
        <div className="row">{dessertList}</div>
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
          .dessert-card {
            transition: transform 0.3s, box-shadow 0.3s;
            cursor: pointer;
          }
          .dessert-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.3);
          }
          .dessert-img {
            height: 200px;
            object-fit: cover;
            transition: transform 0.3s;
          }
          .dessert-img:hover {
            transform: scale(1.05);
          }
          .btn-hover:hover {
            background-color: #28a745cc;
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

export default Desserts;
