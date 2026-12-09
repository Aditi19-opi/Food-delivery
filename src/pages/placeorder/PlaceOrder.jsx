import React, { useContext, useEffect, useState } from "react";
import "./placeorder.css";
import { StoreContext } from "../../components/context/StoreContext";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiCheck, FiCreditCard, FiLock, FiMapPin } from "react-icons/fi";

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItem, url } =
    useContext(StoreContext);

  const navigate = useNavigate();

  const [data, setdata] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const onchangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setdata((data) => ({ ...data, [name]: value }));
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    let orderItems = [];

    food_list.forEach((item) => {
      if (cartItem[item._id] > 0) {
        let itemInfo = { ...item };
        itemInfo.quantity = cartItem[item._id];
        orderItems.push(itemInfo);
      }
    });
    let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + 29,
    };
    let response = await axios.post(url + "/api/order/place", orderData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.data.success) {
      const { session_url } = response.data;
      window.location.replace(session_url);
    } else {
      alert("Error");
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/cart");
    } else if (getTotalCartAmount() === 0) {
      navigate("/cart");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const activeItems = food_list.filter((item) => cartItem[item._id] > 0);
  const subtotal = getTotalCartAmount();

  return (
    <div className="place-order-page">
      <div className="ui-page-hero">
        <div>
          <h1>Delivery &amp; Checkout</h1>
          <p>
            Enter your delivery destination and proceed to encrypted Stripe
            payment.
          </p>
        </div>
        <Link to="/cart" className="cart-back-link">
          <FiArrowLeft />
          <span>Back to Basket</span>
        </Link>
      </div>

      <div className="checkout-steps" aria-label="Checkout progress">
        <div className="checkout-step done">
          <span className="step-dot">
            <FiCheck />
          </span>
          <span>Basket</span>
        </div>
        <div className="step-line done" />
        <div className="checkout-step active">
          <span className="step-dot">2</span>
          <span>Delivery &amp; Payment</span>
        </div>
        <div className="step-line" />
        <div className="checkout-step">
          <span className="step-dot">3</span>
          <span>Confirmation</span>
        </div>
      </div>

      <form onSubmit={placeOrder} className="place-order">
        <div className="place-order-left">
          <div className="form-card-header">
            <div className="form-card-icon">
              <FiMapPin />
            </div>
            <div>
              <h2>Delivery Information</h2>
              <p>Where should our courier deliver your freshly cooked order?</p>
            </div>
          </div>

          <div className="multi-fields">
            <label className="form-field">
              <span>First Name</span>
              <input
                required
                name="firstName"
                onChange={onchangeHandler}
                value={data.firstName}
                type="text"
                placeholder="John"
              />
            </label>
            <label className="form-field">
              <span>Last Name</span>
              <input
                required
                name="lastName"
                onChange={onchangeHandler}
                value={data.lastName}
                type="text"
                placeholder="Doe"
              />
            </label>
          </div>

          <div className="multi-fields">
            <label className="form-field">
              <span>Email Address</span>
              <input
                required
                name="email"
                onChange={onchangeHandler}
                value={data.email}
                type="email"
                placeholder="john@example.com"
              />
            </label>
            <label className="form-field">
              <span>Phone Number</span>
              <input
                required
                name="phone"
                onChange={onchangeHandler}
                value={data.phone}
                type="text"
                placeholder="+1 (555) 234-5678"
              />
            </label>
          </div>

          <label className="form-field">
            <span>Street Address</span>
            <input
              required
              name="street"
              onChange={onchangeHandler}
              value={data.street}
              type="text"
              placeholder="221B Baker Street, Apt 4"
            />
          </label>

          <div className="multi-fields">
            <label className="form-field">
              <span>City</span>
              <input
                required
                name="city"
                onChange={onchangeHandler}
                value={data.city}
                type="text"
                placeholder="New York"
              />
            </label>
            <label className="form-field">
              <span>State / Region</span>
              <input
                required
                name="state"
                onChange={onchangeHandler}
                value={data.state}
                type="text"
                placeholder="NY"
              />
            </label>
          </div>

          <div className="multi-fields">
            <label className="form-field">
              <span>Zip / Postal Code</span>
              <input
                required
                name="zipCode"
                onChange={onchangeHandler}
                value={data.zipCode}
                type="text"
                placeholder="10001"
              />
            </label>
            <label className="form-field">
              <span>Country</span>
              <input
                required
                name="country"
                onChange={onchangeHandler}
                value={data.country}
                type="text"
                placeholder="United States"
              />
            </label>
          </div>
        </div>

        <aside className="place-order-right">
          <div className="checkout-summary-card">
            <h2>Order Summary</h2>

            <div className="checkout-mini-items">
              {activeItems.map((item) => (
                <div className="checkout-mini-row" key={item._id}>
                  <span>
                    {item.name} × {cartItem[item._id]}
                  </span>
                  <span className="tabular-nums">
                    ${item.price * cartItem[item._id]}
                  </span>
                </div>
              ))}
            </div>

            <div className="cart-total-rows">
              <div className="cart-total-details">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal}</span>
              </div>
              <div className="cart-total-details">
                <span>Delivery Fee</span>
                <span className="tabular-nums">${29}</span>
              </div>
              <div className="cart-total-divider" />
              <div className="cart-total-details grand">
                <b>Total Due</b>
                <b className="tabular-nums">${subtotal + 29}</b>
              </div>
            </div>

            <button type="submit" className="checkout-pay-btn">
              <FiCreditCard />
              <span>Proceed to Payment</span>
            </button>

            <p className="checkout-secure-note">
              <FiLock /> Redirects securely to Stripe Checkout
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
};

export default PlaceOrder;
