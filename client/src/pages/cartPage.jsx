import React, { useEffect, useState } from "react";
import { FaArrowCircleLeft } from "react-icons/fa";
import { RxCrossCircled } from "react-icons/rx";
import assets from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import { Link, NavLink } from "react-router-dom";
import toast from "react-hot-toast";
const CartPage = () => {
  let [cartArray, setCartArray] = useState([]);
  let [optionVal, setOptionVal] = useState(0);
  let { orders } = useAppContext();

  let {
    cartItems,
    product,
    cartTotalCount,
    navigate,
    removeFromCart,
    getTotalAmount,
    activeAddress,
    allOrders,
  } = useAppContext();

  useEffect(() => {
    if (!cartItems || !product?.length) return;

    const mergedCart = Object.entries(cartItems)
      .map(([id, qty]) => {
        const prod = product.find((p) => p._id === id);
        if (!prod) return null; // skip if product not found
        return { ...prod, qty };
      })
      .filter(Boolean); // remove nulls

    setCartArray(mergedCart);
  }, [cartItems, product]);

  console.log(orders);
  // console.log("cartItems:", cartItems);
  // console.log("products:", product);

  return (
    <div className="w-full mt-16 flex flex-col md:flex-row">
      <div className="md:w-3/4">
        <div className="flex flex-row gap-4">
          <h3 className="text-3xl font-semibold text-gray-900/90">
            Shopping Cart
          </h3>

          <span className="text-sm text-primary">{cartTotalCount()} items</span>
        </div>

        <div className="grid grid-cols-[2fr_1fr_1fr] gap-4 mt-7">
          <p className="font-semibold text-gray-900/80">Product Details</p>
          <p className="font-semibold text-gray-900/80">Subtotal</p>
          <p className="font-semibold text-gray-900/80">Action</p>
        </div>

        {cartArray.map((item) => (
          <div
            key={item._id}
            className="grid grid-cols-[2fr_1fr_1fr] gap-4 mt-7 items-center"
          >
            <div className="flex items-center gap-4">
              <div
                onClick={() => navigate(`/allproducts/${item._id}`)}
                className="border border-gray-600/30 h-20 w-20 rounded"
              >
                <img
                  src={item.image[0]}
                  className="w-full h-full object-contain cursor-pointer"
                />
              </div>

              <div>
                <p className="font-semibold text-gray-900">{item.name}</p>
                <p className="text-sm text-gray-900/80">Weight:N/A</p>
                <p className="text-sm text-gray-900/80">Qty: {item.qty}</p>
              </div>
            </div>

            <p>Rs.{item.offerPrice * item.qty}</p>

            <RxCrossCircled
              onClick={() => removeFromCart(item._id)}
              className="text-red-500 cursor-pointer text-2xl"
            />
          </div>
        ))}
        <div className="flex flex-row gap-3 items-center mt-6">
          <FaArrowCircleLeft
            onClick={() => navigate("/allproducts")}
            className="text-center text-primary cursor-pointer"
          />
          <p className="text-md text-gray-900/80">Continue Shopping</p>
        </div>
      </div>

      {/* bill */}

      <div className="bg-gray-100 mt-10 p-5 md:w-1/4">
        <h3 className="text-3xl font-bold text-center">Order Summary</h3>
        <hr className="mt-3 border-gray-500  " />
        <p className="text-md font-semibold uppercase mt-3">Delievry Address</p>

        <span className="w-full flex items-end justify-between mt-2">
          {activeAddress ? (
            <p className="text-gray-500">
              {activeAddress.pincode},{activeAddress.street},
              {activeAddress.city},{activeAddress.state}
            </p>
          ) : (
            <p className="text-gray-500">No Address Selected</p>
          )}
          <p
            className="text-primary cursor-pointer hover:underline"
            onClick={() => {
              navigate("/address");
            }}
          >
            Change
          </p>
        </span>

        <p className="mt-3 font-semibold text-md uppercase">Payment Method</p>
        <select
          value={optionVal}
          // onChange={handleChange}
          className="w-full p-2 border border-gray-500 outline-none mt-2 bg-white rounded"
        >
          <option value={0}>Cash On Delivery</option>
          <option value={1}>Pay Online</option>
        </select>
        <hr className="mt-4  border-gray-500 " />
        <span className="w-full flex items-end justify-between mt-3 text-gray-500">
          <p>Price</p>
          <p>Rs. {getTotalAmount()}</p>
        </span>
        <span className="w-full flex items-end justify-between mt-2 text-gray-500">
          <p>Shipping Fee</p>
          <p className="text-primary">free</p>
        </span>
        <span className="w-full flex items-end justify-between mt-2 text-gray-500">
          <p>Tax(5%)</p>
          <p>Rs. {(getTotalAmount() * 0.05).toFixed(2)}</p>
        </span>
        <span className="w-full flex items-end justify-between mt-2 ">
          <p className="font-semibold text-md">Total Amount:</p>
          <p>Rs. {(getTotalAmount() + getTotalAmount() * 0.05).toFixed(2)}</p>
        </span>
        {optionVal == 0 ? (
          <button
            onClick={() =>
              activeAddress
                ? Object.keys(cartItems).length > 0
                  ? (allOrders(activeAddress), navigate("/my-orders"))
                  : toast.error("No Items In The Cart")
                : toast.error("Add Address")
            }
            className="w-full bg-primary text-white p-3 mt-4 rounded cursor-pointer"
          >
            Place Order
          </button>
        ) : (
          <button className="w-full bg-primary text-white p-3 mt-4 rounded cursor-pointer">
            Proceed To Checkout
          </button>
        )}
      </div>
    </div>
  );
};

export default CartPage;
