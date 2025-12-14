import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchVegProducts } from "./store";
import { toast } from "react-toastify";

function Veg() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchVegProducts());
  }, []);

  const VegProducts = useSelector((globalState) => globalState.veg.vegProducts);

  const itemPerPage = 4;
  const totalPages = Math.ceil(VegProducts?.length / itemPerPage);
  const [currentPage, setCurrentPage] = useState(1);

  const startIndex = (currentPage - 1) * itemPerPage;
  const endIndex = startIndex + itemPerPage;
  const currentProducts = VegProducts.slice(startIndex, endIndex);

  const dispatch1 = useDispatch();
  let vegListProducts = currentProducts.map((item) => (
    <div className="col-md-3 mb-4" key={item.id}>
      <div className="card shadow veg-card">
        <img
          src={`http://localhost:3000/${item.ImageUrl}`}

          className="card-img-top veg-img"
          alt={item.name}
        />
        <div className="card-body text-center">
          <h5 className="card-title">{item.name}</h5>
          <p className="card-text text-muted">{item.description}</p>
          <h6 className="text-success">₹ {item.price}</h6>

          {/* Rating */}
          <div className="mb-2">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="text-warning rating-star">
                ★
              </span>
            ))}
          </div>

          <button
            onClick={() => {
              dispatch1(addToCart(item));
              toast.success(`Product ${item.name} added successfully...`);
            }}
            className="btn btn-success w-100 mt-2 btn-hover"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  ));

  return (
    <>
      <h1 className="text-center my-4">Veg Menu</h1>
      <div className="container">
        <div className="row">{vegListProducts}</div>
      </div>

      {/* Pagination Buttons */}
      <div className="d-flex justify-content-center my-4">
        <button
          className="btn btn-primary mx-2"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index}
            onClick={() => setCurrentPage(index + 1)}
            className="btn btn-outline-primary mx-1"
            style={{
              fontWeight: currentPage === index + 1 ? "bold" : "normal",
            }}
          >
            {index + 1}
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
          .veg-card {
            transition: transform 0.3s, box-shadow 0.3s;
            cursor: pointer;
          }
          .veg-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.3);
          }
          .veg-img {
            height: 200px;
            object-fit: cover;
            transition: transform 0.3s;
          }
          .veg-img:hover {
            transform: scale(1.05);
          }
          .btn-hover:hover {
            background-color: #28a745cc;
            transform: scale(1.05);
          }
          .rating-star {
            font-size: 1rem;
            cursor: pointer;
            transition: transform 0.2s;
          }
          .rating-star:hover {
            transform: scale(1.2);
          }
        `}
      </style>
    </>
  );
}

export default Veg;
