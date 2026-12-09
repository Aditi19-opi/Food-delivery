import React, { useEffect, useState } from "react";
import "./verify.css";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldIcon,
} from "../../components/Icons";

const Verify = ({ url }) => {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const [status, setStatus] = useState(orderId ? "verifying" : "invalid");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!orderId) return;
    let ignore = false;

    async function verifyPayment() {
      try {
        const response = await axios.post(`${url}/api/order/verify`, {
          success,
          orderId,
        });
        if (ignore) return;
        if (response.data.success) {
          setStatus("paid");
          setMessage(
            response.data.message || "Payment confirmed and order updated."
          );
        } else {
          setStatus("failed");
          setMessage(
            response.data.message || "Payment was cancelled or not completed."
          );
        }
      } catch (error) {
        console.log(error);
        if (!ignore) {
          setStatus("error");
          setMessage("Unable to verify payment with the backend server.");
        }
      }
    }

    verifyPayment();
    return () => {
      ignore = true;
    };
  }, [orderId, success, url]);

  const shortOrderId = orderId
    ? `#${String(orderId).slice(-6).toUpperCase()}`
    : null;

  return (
    <div className="admin-verify-page">
      <div className="admin-verify-card">
        {status === "verifying" && (
          <>
            <div className="admin-verify-spinner-wrap">
              <div className="admin-verify-spinner" />
              <span className="admin-verify-shield">
                <ShieldIcon />
              </span>
            </div>
            <span className="admin-eyebrow">Stripe Redirect</span>
            <h1>Confirming Payment Status</h1>
            <p>
              Verifying checkout session for order{" "}
              {shortOrderId && <strong className="mono">{shortOrderId}</strong>}{" "}
              with the backend API.
            </p>
          </>
        )}

        {status === "paid" && (
          <>
            <div className="admin-verify-badge is-paid">
              <CheckCircleIcon />
            </div>
            <span className="admin-eyebrow">Checkout Complete</span>
            <h1>Payment Confirmed</h1>
            <p>
              Order {shortOrderId && <strong className="mono">{shortOrderId}</strong>}{" "}
              has been marked as paid ({message}) and is ready in the fulfillment
              queue.
            </p>
            <div className="admin-verify-actions">
              <Link to="/orders" className="admin-verify-btn primary">
                <span>View in Orders Queue</span>
                <ArrowRightIcon />
              </Link>
              <a
                href="http://localhost:5173/myorders"
                className="admin-verify-btn secondary"
              >
                <span>Open Customer Orders</span>
              </a>
            </div>
          </>
        )}

        {(status === "failed" || status === "error" || status === "invalid") && (
          <>
            <div className="admin-verify-badge is-failed">
              <AlertCircleIcon />
            </div>
            <span className="admin-eyebrow">
              {status === "invalid" ? "Missing Reference" : "Payment Status"}
            </span>
            <h1>
              {status === "invalid"
                ? "No Order Reference Found"
                : status === "error"
                ? "Verification Unavailable"
                : "Payment Not Completed"}
            </h1>
            <p>
              {status === "invalid"
                ? "This verification URL does not include an orderId parameter."
                : message}
            </p>
            <div className="admin-verify-actions">
              <Link to="/orders" className="admin-verify-btn primary">
                <span>Go to Orders Queue</span>
                <ArrowRightIcon />
              </Link>
              <a
                href="http://localhost:5173/"
                className="admin-verify-btn secondary"
              >
                <span>Return to Storefront</span>
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Verify;
