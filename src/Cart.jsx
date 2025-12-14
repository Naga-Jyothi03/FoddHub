import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { incButton, decButton, removeFromCart, placeOrder, clearCart } from "./store";
import { QRCodeCanvas } from "qrcode.react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import SendOrderEmail from "./SendOrderEmail";
import Swal from "sweetalert2";

import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Image,
  Badge,
  InputGroup,
  ListGroup
} from "react-bootstrap";
import { BsFillNodeMinusFill } from "react-icons/bs";

function Cart() {
  const cartItems = useSelector((globalState) => globalState.cart);
  const { discount, applied, message } = useSelector(
    (globalState) => globalState.coupon
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [discountPercentage, setDiscountPercentage] = useState(null);
  const [customerEmail, setCustomerEmail] = useState("");
  const [showQR, setShowQR] = useState(false);

  // ---------------------------------
  // PRICE CALCULATIONS
  // ---------------------------------
  const allCalculations = useMemo(() => {
    let totalAmount = cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const discountAmount = (totalAmount * discountPercentage) / 100;
    const amountAfterDiscount = totalAmount - discountAmount;
    const gstAmount = (amountAfterDiscount * 18) / 100;
    const couponAmount = (amountAfterDiscount * discount) / 100;
    const shippingFee = 40;

    const netAmount =
      Math.round((amountAfterDiscount + gstAmount - couponAmount + shippingFee) * 100) /
      100;

    return {
      totalAmount,
      discountAmount,
      amountAfterDiscount,
      gstAmount,
      shippingFee,
      couponAmount,
      netAmount,
    };
  }, [cartItems, discountPercentage, discount, applied]);

  const {
    totalAmount,
    discountAmount,
    amountAfterDiscount,
    gstAmount,
    shippingFee,
    couponAmount,
    netAmount,
  } = allCalculations;

  // UPI Payment Link
  const upiID = "9381970875@ibl";
  const payerName = "Food Store";
  const upiLink = `upi://pay?pa=${upiID}&pn=${encodeURIComponent(
    payerName
  )}&am=${netAmount}&cu=INR`;

  // ---------------------------------
  // CHECKOUT HANDLER WITH SWEETALERT
  // ---------------------------------

const handleCheckOut = async () => {
  if (cartItems.length === 0) {
    toast.error("Your cart is empty!");
    return;
  }

  // Show QR code
  setShowQR(true);

  setTimeout(() => {
    Swal.fire({
      title: "Complete UPI Payment",
      html: `
        <p>Please complete the payment of <b>₹${netAmount}</b> using the QR shown above.</p>
        <p>After payment, click <b>I have Paid</b>.</p>
      `,
      icon: "info",
      showCancelButton: true,
      confirmButtonText: "I have Paid",
      cancelButtonText: "Cancel Payment"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          // ✅ Place order
          await dispatch(
            placeOrder({
              items: cartItems,
              totalAmount: netAmount
            })
          );

          // ✅ Clear cart immediately
          dispatch(clearCart());

          Swal.fire({
            title: "Payment Successful!",
            text: "Your order has been placed.",
            icon: "success",
            timer: 2000,
            showConfirmButton: false
          });

          // Navigate after success
          setTimeout(() => navigate("/"), 2000);

        } catch (error) {
          console.error("ORDER ERROR 👉", error);

          Swal.fire({
            title: "Order Failed",
            text: error?.response?.data?.message || error.message,
            icon: "error"
          });
        }

      } else {
        Swal.fire({
          title: "Payment Cancelled",
          icon: "error",
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  }, 400);
};


  // ---------------------------------
  // CART ITEM COMPONENT
  // ---------------------------------
  const CartItem = ({ item }) => (
    <ListGroup.Item className="py-3 border-0 mb-3 shadow-sm rounded">
      <Row className="align-items-center gx-3">
        <Col xs={3} md={2}>
          <Image
            src={`http://localhost:3000/${item.ImageUrl}`}
            rounded
            fluid
            style={{ borderRadius: "12px", maxHeight: 80, objectFit: "cover" }}
            alt={item.name}
          />
        </Col>

        <Col xs={9} md={6}>
          <div className="d-flex flex-column">
            <div className="d-flex align-items-center justify-content-between">
              <h5 className="mb-1" style={{ fontWeight: 700 }}>
                {item.name}
              </h5>
              <Badge bg="light" text="dark" className="border">
                ₹{item.price}
              </Badge>
            </div>
            <small className="text-muted">{item.description}</small>
          </div>
        </Col>

        <Col
          xs={12}
          md={4}
          className="mt-3 mt-md-0 d-flex align-items-center justify-content-end"
        >
          <div className="d-flex align-items-center">
            <Button
              size="sm"
              variant="outline-success"
              className="me-2"
              onClick={() => dispatch(decButton(item))}
            >
              −
            </Button>

            <div className="px-3 py-1 border rounded bg-light fw-bold">
              {item.quantity}
            </div>

            <Button
              size="sm"
              variant="outline-success"
              className="ms-2"
              onClick={() => dispatch(incButton(item))}
            >
              +
            </Button>

            <Button
              size="sm"
              variant="danger"
              className="ms-3"
              onClick={() => dispatch(removeFromCart(item))}
            >
              Remove
            </Button>
          </div>
        </Col>
      </Row>
    </ListGroup.Item>
  );

  // ---------------------------------
  // MAIN RETURN UI
  // ---------------------------------
  return (
    <Container className="my-4" style={{ maxWidth: 1100 }}>
      {cartItems.length === 0 ? (
        <Card className="p-5 text-center shadow-sm">
          <h4 className="mb-0 text-muted">Your Cart is Empty 🛒</h4>
        </Card>
      ) : (
        <>
          <Row>
            {/* LEFT SECTION */}
            <Col md={8}>
              <div className="mb-3 d-flex justify-content-between align-items-center">
                <h3 style={{ fontWeight: 800, fontSize: 24 }}>Your Cart</h3>
              </div>

              <Card className="mb-3 p-3">
                <ListGroup variant="flush">
                  {cartItems.map((item) => (
                    <CartItem item={item} key={item.id} />
                  ))}
                </ListGroup>
              </Card>

              {/* DISCOUNT BUTTONS */}
              <Card className="mb-3 p-3">
                <Row className="g-3 align-items-center">
                  <Col xs={12} md={8}>
                    <h5 style={{ fontWeight: 700 }}>Add Quick Discount</h5>
                    <div className="mt-2">
                      {[10, 20, 30].map((num) => (
                        <Button
                          key={num}
                          variant={discountPercentage === num ? "success" : "primary"} // Active button highlighted
                          className="me-2 mb-2"
                          disabled={discountPercentage !== null && discountPercentage !== num} // Disable others after click
                          onClick={() => {
                            setDiscountPercentage(num); // Store clicked discount
                            toast.success(`${num}% discount applied`);
                          }}
                        >
                          {num}% Discount
                        </Button>
                      ))}
                    </div>
                  </Col>
                </Row>
              </Card>



              {/* EMAIL INPUT FIELD OUTSIDE DISCOUNT */}
              <Card className="p-3 mb-3 shadow-sm">
                <h5 style={{ fontWeight: 700 }}>Customer Email</h5>
                <div className="d-flex mt-2" style={{ gap: "10px" }}>
                  <Form.Control
                    placeholder="Enter email for receipt"
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                  />

                  <Button
                    variant="primary"
                    onClick={() => {
                      if (!customerEmail) {
                        toast.error("Please enter a valid email!");
                        return;
                      }
                      toast.success("Email added successfully!");
                    }}
                  >
                    Save Email
                  </Button>
                </div>
              </Card>

              {/* EMAIL SENDER */}
              <Card className="p-3">
                <SendOrderEmail
                  CART_ITEMS={cartItems}
                  TOTAL_AMOUNT={totalAmount}
                  TAX_AMOUNT={gstAmount}
                  SHIPPING_FEE={shippingFee}
                  CUSTOMER_EMAIL={customerEmail}
                  ORDER_ID={Date.now()}
                  PAYMENT_METHOD="UPI Payment"
                />

                <div className="mt-3">
                  {applied ? (
                    <h6 className="text-success fw-bold">
                      Coupon Applied: ₹{couponAmount}
                    </h6>
                  ) : (
                    <h6 className="text-danger fw-bold">{message}</h6>
                  )}
                </div>
              </Card>
            </Col>

            {/* RIGHT SECTION */}
            <Col md={4}>
              <Card className="p-3 mb-3 shadow-sm">
                <h5 style={{ fontWeight: 800 }}>Price Details</h5>
                <hr />

                <div className="d-flex justify-content-between mb-2">
                  <div>Total</div>
                  <div>₹{totalAmount}</div>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <div>Discount</div>
                  <div>- ₹{discountAmount}</div>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <div>After Discount</div>
                  <div>₹{amountAfterDiscount}</div>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <div>GST (18%)</div>
                  <div>₹{gstAmount}</div>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <div>Shipping</div>
                  <div>₹{shippingFee}</div>
                </div>

                <hr />

                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <div style={{ fontSize: 14, color: "#6c757d" }}>
                      Payable Amount
                    </div>
                    <div style={{ fontWeight: 800, fontSize: 22 }}>
                      ₹{netAmount}
                    </div>
                  </div>
                </div>

                <Button
                  variant="success"
                  className="w-100 mt-3"
                  onClick={handleCheckOut}
                >
                  Checkout (Pay Now)
                </Button>

                {showQR && (
                  <div className="mt-3 text-center">
                    <div
                      className="p-3"
                      style={{ background: "#f8f9fa", borderRadius: 12 }}
                    >
                      <h6 className="mb-2">Scan to Pay</h6>
                      <div className="mb-2">Amount: ₹{netAmount}</div>
                      <QRCodeCanvas value={upiLink} size={200} />
                    </div>
                  </div>
                )}
              </Card>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
}

export default Cart;
