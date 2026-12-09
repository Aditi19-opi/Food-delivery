import React, { useContext, useEffect } from "react";
import "./verify.css";
import { useNavigate, useSearchParams } from "react-router-dom";
import { StoreContext } from "../../components/context/StoreContext";
import axios from "axios";
import { FiShield } from "react-icons/fi";

const Verify = () => {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");
  const { url } = useContext(StoreContext);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyPayment = async () => {
      const response = await axios.post(url + "/api/order/verify", {
        success,
        orderId,
      });
      if (response.data.success) {
        navigate("/myorders");
      } else {
        navigate("/");
      }
    };
    verifyPayment();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="verify">
      <div className="verify-card">
        <div className="verify-spinner-wrap">
          <div className="spinner" />
          <span className="verify-shield">
            <FiShield />
          </span>
        </div>
        <h2>Confirming your payment</h2>
        <p>
          We are verifying your checkout status with Stripe and preparing your
          order receipt.
        </p>
      </div>
    </div>
  );
};

export default Verify;
