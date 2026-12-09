import React, { useContext, useState } from "react";
import "./cart.css";
import { StoreContext } from "../../components/context/StoreContext";
import { Link, useNavigate } from "react-router-dom";
import { EmptyState } from "../../components/ui/Reveal";
import {
  FiShoppingBag,
  FiTrash2,
  FiPlus,
  FiMinus,
  FiTag,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";

const Cart = () => {
  const {
    cartItem,
    food_list,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
  } = useContext(StoreContext);
  const [code, setcode] = useState("");

  const navigate = useNavigate();

  const cartProducts = food_list.filter((item) => cartItem[item._id] > 0);
  const totalQuantity = cartProducts.reduce(
    (sum, item) => sum + cartItem[item._id],
    0
  );
  const subtotal = getTotalCartAmount();

  return (
    <div className="cart-page">
      <div className="ui-page-hero">
        <div>
          <h1>Your Basket</h1>
          <p>
            Review your selected dishes, adjust quantities, or apply a promo
            code before proceeding to delivery details.
          </p>
        </div>
        <Link to="/" className="cart-back-link">
          <FiArrowLeft />
          <span>Continue Browsing</span>
        </Link>
      </div>

      {cartProducts.length === 0 ? (
        <EmptyState
          icon={<FiShoppingBag />}
          title="Your basket is currently empty"
          description="Add freshly prepared dishes from our menu to see your order breakdown here."
          action={
            <Link to="/" className="ui-btn-primary">
              <span>Explore Menu</span>
              <FiArrowRight />
            </Link>
          }
        />
      ) : (
        <div className="cart-layout">
          <div className="cart-items-panel">
            <div className="cart-panel-header">
              <h2>Selected Dishes</h2>
              <span className="cart-items-badge tabular-nums">
                {totalQuantity} {totalQuantity === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="cart-items-list">
              {cartProducts.map((item) => {
                const qty = cartItem[item._id];
                return (
                  <div key={item._id} className="cart-item-row">
                    <img
                      src={`${url}/images/${item.image}`}
                      alt={item.name}
                      className="cart-item-thumb"
                    />

                    <div className="cart-item-details">
                      <span className="cart-item-cat">{item.category}</span>
                      <h3>{item.name}</h3>
                      <p className="cart-item-unit tabular-nums">
                        ${item.price} each
                      </p>
                    </div>

                    <div className="cart-qty-control">
                      <button
                        type="button"
                        onClick={() => removeFromCart(item._id)}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <FiMinus />
                      </button>
                      <span className="tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(item._id)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <FiPlus />
                      </button>
                    </div>

                    <p className="cart-item-line-total tabular-nums">
                      ${item.price * qty}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item._id)}
                      className="cart-remove-btn"
                      aria-label={`Remove one ${item.name}`}
                      title="Remove one"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="cart-sidebar">
            <div className="cart-summary-card">
              <h2>Order Summary</h2>
              <div className="cart-total-rows">
                <div className="cart-total-details">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${subtotal}</span>
                </div>
                <div className="cart-total-details">
                  <span>Delivery Fee</span>
                  <span className="tabular-nums">${29}</span>
                </div>
                {code === "FREE12" && (
                  <div className="cart-total-details discount">
                    <span>Coupon discount (FREE12)</span>
                    <span className="tabular-nums">-${10}</span>
                  </div>
                )}
                <div className="cart-total-divider" />
                <div className="cart-total-details grand">
                  <b>Total</b>
                  <b className="tabular-nums">
                    ${subtotal + 29 - (code === "FREE12" ? 10 : 0)}
                  </b>
                </div>
              </div>

              <button
                type="button"
                className="cart-checkout-btn"
                onClick={() => navigate("/order")}
              >
                <span>Proceed to Checkout</span>
                <FiArrowRight />
              </button>
            </div>

            <div className="cart-promocode-card">
              <div className="promo-heading">
                <FiTag />
                <span>Promo Code</span>
              </div>
              <p>If you have a promo code, enter it below to apply.</p>
              <div className="cart-promocode-input">
                <input
                  value={code}
                  onChange={(e) => setcode(e.target.value)}
                  type="text"
                  placeholder="Enter code (e.g. FREE12)"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (code === "FREE12") {
                      alert("Coupon applied");
                    } else {
                      alert("Invalid coupon");
                    }
                  }}
                >
                  Apply
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
