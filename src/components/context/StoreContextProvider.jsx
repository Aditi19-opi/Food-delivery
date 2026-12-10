import { useEffect, useState } from "react";
import { StoreContext } from "./StoreContext";
import axios from "axios";
// import { food_list } from "../../assets/frontend_assets/assets";

const StoreContextProvider = (props) => {
  const [food_list, setfood_list] = useState([]);
  const [cartItem, setcartItem] = useState({});
  const [token, settoken] = useState("");
  const url = import.meta.env.VITE_API_URL;

  const addToCart = async (itemId) => {
    if (!cartItem[itemId]) {
      setcartItem((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setcartItem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
    if (token) {
      await axios.post(
        url + "/api/cart/add",
        { itemId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
    }
  };

  const removeFromCart = async (itemId) => {
    setcartItem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
    if (token) {
      await axios.post(
        url + "/api/cart/remove",
        { itemId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItem) {
      if (cartItem[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        totalAmount += itemInfo.price * cartItem[item];
      }
    }

    return totalAmount;
  };

  const fetchFoodList = async () => {
    try {
      console.log("Backend URL:", url);

      const response = await axios.get(url + "/api/food/list");

      console.log("Food API response:", response.data);

      setfood_list(response.data.data);
    } catch (error) {
      console.error("Food API Error:", error);
    }
  };

  const loadCartData = async (token) => {
    const response = await axios.post(
      url + "/api/cart/get",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    setcartItem(response.data.cartData)
  };

  useEffect(() => {
    async function loadData() {
      await fetchFoodList();
      const savedToken = localStorage.getItem("token")
      if (savedToken) {
        settoken(savedToken);
        await loadCartData(savedToken)
      }
    }
    loadData();
  }, []);

  const contextValue = {
    food_list,
    cartItem,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    settoken,
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
