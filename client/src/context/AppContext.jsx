import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";
import { v4 as uuidv4 } from "uuid";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  let [user, setUser] = useState(false);
  let [isSeller, setIsSeller] = useState(false);
  const [product, setProduct] = useState([]);
  let [cartItems, setCartItems] = useState({});
  let [isSignupPage, setIsSignupPage] = useState(false);
  let [isPasswordShown, setIsPasswordShown] = useState(false);
  let [isConfirmPasswordShown, setIsConfirmPasswordShown] = useState(false);
  let [searchQuery, setSearchQuery] = useState({});
  let [count, setCount] = useState(0);
  let [activeAddress, setActiveAddress] = useState(null);
  let [orders, setOrders] = useState([]);
  let [sellerUser, setSellerUser] = useState(true); // i have to change it later
  let [sideBarActiveTab, setSideBarActiveTab] = useState(1);

  let [formData, setFormData] = useState({
    id: uuidv4(),
    firstname: "",
    lastname: "",
    email: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    phone: "",
  });

  function cartTotalCount() {
    let totalCount = 0;
    for (const item in cartItems) {
      totalCount += cartItems[item];
    }
    return totalCount;
  }
  //add to cart function
  function addToCart(itemId) {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }
    setCartItems(cartData);
    toast.success("Added to Cart");
  }
  //update the cart function
  function updateCartItem(itemId, quantity) {
    let cartData = structuredClone(cartItems);
    cartData[itemId] = quantity;
    setCartItems(cartData);
    toast.success("Cart Updated");
  }
  //delete the cart function
  function removeFromCart(itemId) {
    let cartData = structuredClone(cartItems);
    if (cartData[itemId]) {
      cartData[itemId] -= 1;
      if (cartData[itemId] === 0) {
        delete cartData[itemId];
      }
    }
    setCartItems(cartData);
    toast.success("Removed from cart");
  }

  function getTotalAmount() {
    let totAmount = 0;
    for (const item in cartItems) {
      let qty = cartItems[item];
      const prod = product.find((p) => p._id == item);

      if (prod) {
        totAmount += prod.offerPrice * qty;
      }
    }
    return totAmount;
  }

  function allOrders() {
    setOrders((prevOrders) => [
      ...prevOrders,
      {
        id: uuidv4(),
        items: cartItems,
        address: activeAddress,
      },
    ]);
    toast.success("Order Placed Successfully");
  }
  function fetchProduct() {
    setProduct(dummyProducts);
  }
  useEffect(() => {
    fetchProduct();
  }, []);
  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    product,
    addToCart,
    updateCartItem,
    removeFromCart,
    cartItems,
    isSignupPage,
    setIsSignupPage,
    isPasswordShown,
    setIsPasswordShown,
    isConfirmPasswordShown,
    setIsConfirmPasswordShown,
    searchQuery,
    setSearchQuery,
    cartTotalCount,
    getTotalAmount,
    formData,
    setFormData,

    activeAddress,
    setActiveAddress,
    allOrders,
    orders,
    sellerUser,
    setSellerUser,
    sideBarActiveTab,
    setSideBarActiveTab,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  return useContext(AppContext);
};
