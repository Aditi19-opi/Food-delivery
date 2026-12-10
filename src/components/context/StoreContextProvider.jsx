import { useCallback, useEffect, useState } from "react";
import { StoreContext } from "./StoreContext";
import axios from "axios";

const FAVORITES_STORAGE_KEY = "tomato_favorites";

const readStoredFavorites = () => {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const StoreContextProvider = (props) => {
  const [food_list, setfood_list] = useState([]);
  const [cartItem, setcartItem] = useState({});
  const [token, settoken] = useState("");
  const [favorites, setFavorites] = useState(readStoredFavorites);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocusTick, setSearchFocusTick] = useState(0);
  const url = import.meta.env.VITE_API_URL;

  const toggleFavorite = useCallback((itemId) => {
    setFavorites((prev) => {
      const exists = prev.includes(itemId);
      const next = exists
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId];
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (itemId) => favorites.includes(itemId),
    [favorites]
  );

  const triggerSearchFocus = useCallback(() => {
    setSearchFocusTick((n) => n + 1);
  }, []);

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
        }
      );
    }
  };

  const removeFromCart = async (itemId) => {
    setcartItem((prev) => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) - 1),
    }));
    if (token) {
      await axios.post(
        url + "/api/cart/remove",
        { itemId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItem) {
      if (cartItem[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItem[item];
        }
      }
    }

    return totalAmount;
  };

  const fetchFoodList = async () => {
    try {
      const response = await axios.get(url + "/api/food/list");
      setfood_list(response.data.data || []);
    } catch (error) {
      console.error("Food API Error:", error);
    }
  };

  const loadCartData = async (savedToken) => {
    try {
      const response = await axios.post(
        url + "/api/cart/get",
        {},
        {
          headers: {
            Authorization: `Bearer ${savedToken}`,
          },
        }
      );
      setcartItem(response.data.cartData || {});
    } catch (error) {
      console.error("Cart API Error:", error);
    }
  };

  useEffect(() => {
    async function loadData() {
      await fetchFoodList();
      const savedToken = localStorage.getItem("token");
      if (savedToken) {
        settoken(savedToken);
        await loadCartData(savedToken);
      }
    }
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    favorites,
    toggleFavorite,
    isFavorite,
    searchQuery,
    setSearchQuery,
    searchFocusTick,
    triggerSearchFocus,
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
