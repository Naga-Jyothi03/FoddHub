import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "./store";
import { BsCalendarDate, BsBoxSeam } from "react-icons/bs";

function Orders() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const { ordersDetails, loading, error } = useSelector(
    (state) => state.allorders
  );

  if (loading) return <h2 className="text-center mt-5">Loading Orders...</h2>;
  if (error) return <h2 className="text-center text-danger mt-5">{error}</h2>;

  return (
    <div className="container py-4">
      <h1 className="fw-bold text-primary mb-4">My Orders</h1>

      {ordersDetails.length === 0 ? (
        <h3 className="text-muted text-center">No Orders Found</h3>
      ) : (
        ordersDetails.map((order) => (
          <div
            key={order._id}
            className="card shadow-sm p-4 mb-4 border-0 rounded-4"
            style={{ background: "#fafafa" }}
          >
            {/* ORDER HEADER */}
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                <h4 className="fw-bold text-dark mb-1">
                  <BsBoxSeam className="me-2 text-primary" />
                  Order #{order._id.slice(-6)}
                </h4>
                <span className="text-muted small">
                  <BsCalendarDate className="me-1" />
                  {new Date(order.orderDate).toLocaleString()}
                </span>
              </div>

              <span className="badge bg-success rounded-pill px-3 py-2 fs-6">
                Delivered
              </span>
            </div>

            <hr />

            {/* ORDER ITEMS */}
            <div className="mt-3">
              {order.items.map((item) => (
                <div
                  key={item._id}
                  className="d-flex mb-4 p-3 rounded-3"
                  style={{
                    background: "white",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                    gap: "15px",
                  }}
                >
                  {/* IMAGE */}
                  <img
                    src={`http://localhost:3000/${item.ImageUrl}`}
                    alt={item.name}
                    className="rounded-3"
                    style={{
                      width: "110px",
                      height: "110px",
                      objectFit: "cover",
                    }}
                  />

                  {/* DETAILS */}
                  <div className="flex-grow-1">
                    <h5 className="fw-bold mb-2">{item.name}</h5>
                    <p className="text-muted small mb-2">
                      {item.description || "Delicious food item."}
                    </p>

                    <div className="d-flex justify-content-between mt-2">
                      <span className="fw-semibold">Qty: {item.quantity || 1}</span>
                      <span className="fw-semibold">₹ {item.price}</span>
                      <span className="fw-bold text-primary">
                        ₹ {item.price * (item.quantity || 1)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ORDER FOOTER */}
            <div className="d-flex justify-content-end mt-3">
              <h4 className="fw-bold text-primary">
                Total Paid: ₹ {order.totalAmount}
              </h4>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
