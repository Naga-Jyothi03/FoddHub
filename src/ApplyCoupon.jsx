import { useState } from "react";
import { useDispatch } from "react-redux";
import { applyCoupon } from "./store";

function CouponApply() {
    const [couponCode, setCouponCode] = useState("");
    const dispatch = useDispatch();
    const handleApplyCoupon = () => {
        dispatch(applyCoupon(couponCode));
    };

    return (
        <div className="mb-4">
            <input type="text" className="form-control d-inline-block w-50" 
            placeholder="Enter Coupon Code" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} />
            <button className="btn btn-primary ms-2" onClick={handleApplyCoupon}>Apply Coupon</button>
        </div>
    );
}

export default CouponApply;