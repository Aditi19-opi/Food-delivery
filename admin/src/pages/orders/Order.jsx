import React, { useEffect, useState } from "react";
import "./order.css";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets";
import {
  DollarIcon,
  PackageIcon,
  TruckIcon,
} from "../../components/Icons";

const Order = ({ url }) => {
  const [orders, setorder] = useState([]);

  const fetchAllOrder = async () => {
    try {
      const response = await axios.get(url + "/api/order/list");
      if (response.data.success) {
        setorder(response.data.data);
      } else {
        toast.error("Error");
      }
    } catch (error) {
      console.log(error);
      toast.error("Server Error");
    }
  };

  const statusHandler = async (e, orderId) => {
    const response = await axios.post(url + "/api/order/status", {
      orderId,
      status: e.target.value,
    });
    if (response.data.success) {
      await fetchAllOrder();
    }
  };

  useEffect(() => {
    let ignore = false;
    async function loadOrders() {
      try {
        const response = await axios.get(url + "/api/order/list");
        if (ignore) return;
        if (response.data.success) {
          setorder(response.data.data);
        } else {
          toast.error("Error");
        }
      } catch (error) {
        console.log(error);
        if (!ignore) toast.error("Server Error");
      }
    }
    loadOrders();
    return () => {
      ignore = true;
    };
  }, [url]);

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.amount || 0),
    0
  );
  const deliveredCount = orders.filter(
    (o) => (o.status || "").toLowerCase() === "delivered"
  ).length;
  const activeCount = orders.length - deliveredCount;

  const getStatusClass = (status = "") => {
    const s = status.toLowerCase();
    if (s === "delivered") return "is-delivered";
    if (s === "out for delivery") return "is-transit";
    return "is-processing";
  };

  return (
    <div className="order-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">Fulfillment Queue</span>
          <h1>Customer Orders</h1>
          <p>
            Inspect order line items, customer delivery addresses, and update
            dispatch statuses.
          </p>
        </div>
      </div>

      <div className="admin-kpi-grid">
        <div className="admin-kpi-card">
          <span className="admin-kpi-icon">
            <PackageIcon />
          </span>
          <div>
            <p className="admin-kpi-label">Total Orders</p>
            <strong className="admin-kpi-value tabular-nums">
              {orders.length}
            </strong>
          </div>
        </div>
        <div className="admin-kpi-card">
          <span className="admin-kpi-icon">
            <TruckIcon />
          </span>
          <div>
            <p className="admin-kpi-label">Active / Processing</p>
            <strong className="admin-kpi-value tabular-nums">
              {activeCount}
            </strong>
          </div>
        </div>
        <div className="admin-kpi-card">
          <span className="admin-kpi-icon">
            <DollarIcon />
          </span>
          <div>
            <p className="admin-kpi-label">Order Volume</p>
            <strong className="admin-kpi-value tabular-nums">
              ${totalRevenue}
            </strong>
          </div>
        </div>
      </div>

      <div className="order-list">
        {orders.length === 0 ? (
          <div className="order-empty-card">No orders recorded yet.</div>
        ) : (
          orders.map((order, idx) => (
            <div key={order._id || idx} className="order-item">
              <div className="order-parcel-tile">
                <img src={assets.parcel_icon} alt="Parcel" />
              </div>

              <div className="order-details-col">
                <div className="order-id-line">
                  <span className="order-id-tag">
                    #{String(order._id || idx + 1).slice(-6).toUpperCase()}
                  </span>
                  <span className={`order-pill ${getStatusClass(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                <p className="order-item-food">
                  {order.items.map((item, index) =>
                    index === order.items.length - 1
                      ? `${item.name} × ${item.quantity}`
                      : `${item.name} × ${item.quantity}, `
                  )}
                </p>

                <p className="order-item-name">
                  {order.address.firstName + " " + order.address.lastName}
                </p>

                <div className="order-item-address">
                  <p>{order.address.street + ", "}</p>
                  <p>
                    {order.address.city +
                      ", " +
                      order.address.state +
                      ", " +
                      order.address.country +
                      ", " +
                      order.address.zipCode}
                  </p>
                </div>

                <p className="order-item-phone">{order.address.phone}</p>
              </div>

              <div className="order-metric-col">
                <span>Items</span>
                <strong className="tabular-nums">{order.items.length}</strong>
              </div>

              <div className="order-metric-col">
                <span>Amount</span>
                <strong className="order-amount-val tabular-nums">
                  ${order.amount}
                </strong>
              </div>

              <div className="order-action-col">
                <label className="status-select-label">
                  <span>Fulfillment Status</span>
                  <select
                    onChange={(e) => statusHandler(e, order._id)}
                    value={order.status}
                  >
                    <option value="Food Processing">Food Processing</option>
                    <option value="Out for delivery">Out for delivery</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </label>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Order;
