import React, { useContext, useState } from "react";
import "./cart.css";
import { StoreContext } from "../../components/context/StoreContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItem, food_list, removeFromCart, getTotalCartAmount, url } =
    useContext(StoreContext);
  const [code, setcode] = useState("");

  const navigate = useNavigate();

  return (
    <>
      <div className="cart">
        <div className="cart-items">
          <div className="cart-items-title">
            <p>Items</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
          </div>
          <br />
          <hr />
          {food_list.map((item) => {
            if (cartItem[item._id] > 0) {
              return (
                <>
                  <div
                    key={item._id}
                    className="cart-items-title cart-items-item"
                  >
                    <img src={url+"/images/"+item.image} alt="" />
                    <p>{item.name}</p>
                    <p>${item.price}</p>
                    <p>{cartItem[item._id]}</p>
                    <p>${item.price * cartItem[item._id]}</p>
                    <p
                      onClick={() => removeFromCart(item._id)}
                      className="cross"
                    >
                      X
                    </p>
                  </div>
                  <hr />
                </>
              );
            }
          })}
        </div>
        <div className="cart-bottom">
          <div className="cart-total">
            <h2>Cart Total</h2>
            <div>
              <div className="cart-total-details">
                <p>Subtotal</p>
                <p>${getTotalCartAmount()}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <p>Delivery Fee</p>
                <p>${29}</p>
              </div>
              <hr />
              {code === "FREE12" &&
                (<>
                  <div className="cart-total-details">
                    <p>Coupon discount</p>
                    <p>${10}</p>
                  </div>
                  <hr />
                </>)}
              <div className="cart-total-details">
                <b>Total</b>
                <b>
                  ${getTotalCartAmount() + 29 - (code === "FREE12" ? 10 : 0)}
                </b>
              </div>
            </div>
            <button onClick={() => navigate("/order")}>
              PROCEED TO CHECKOUT
            </button>
          </div>
          <div className="cart-promocode">
            <div>
              <p>If you have a promo code, Enter it here</p>
              <div className="cart-promocode-input">
                <input
                  value={code}
                  onChange={(e) => setcode(e.target.value)}
                  type="text"
                  placeholder="Promocode"
                />
                <button
                  onClick={() => {
                    if (code === "FREE12") {
                      alert("Coupon applied");
                    } else {
                      alert("Invalid coupon");
                    }
                  }}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
