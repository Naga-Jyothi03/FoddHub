import emailjs from "@emailjs/browser";
import { useState } from "react";

function SendOrderEmail({
  CART_ITEMS,
  TOTAL_AMOUNT,
  TAX_AMOUNT,
  SHIPPING_FEE,
  CUSTOMER_EMAIL,
  ORDER_ID,
  PAYMENT_METHOD
}) {
  const [emailSent, setEmailSent] = useState(false);

  const sendEmail = async () => {
    // Build a simple text/html summary instead of Base64 images
    const ordersString = CART_ITEMS.map(item => `
      <div style="border:1px solid #ddd; padding:10px; border-radius:10px; margin-bottom:15px;">
        <h4>${item.name}</h4>
        <p><b>Price:</b> ₹${item.price}</p>
        <p><b>Quantity:</b> ${item.quantity}</p>
      </div>
    `).join("");

    const templateParams = {
      orders: ordersString,
      total_amount: TOTAL_AMOUNT,
      tax_amount: TAX_AMOUNT,
      shipping_fee: SHIPPING_FEE,
      user_email: CUSTOMER_EMAIL,
      order_id: ORDER_ID,
      payment_method: PAYMENT_METHOD,
      order_date: new Date().toLocaleString(),
    };

    emailjs
      .send(
        "service_efw30cm",
        "template_bca6gxj",
        templateParams,
        "3fhVJkH_Fy8uBW0gV"
      )
      .then(() => setEmailSent(true))
      .catch((err) => console.log("EmailJS error:", err));
  };

  return (
    <div>
      <button onClick={sendEmail}>Send Order Email</button>
      {emailSent && <p>Email Sent Successfully!</p>}
    </div>
  );
}

export default SendOrderEmail;
