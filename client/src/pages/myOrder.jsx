import React from "react";
import assets from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const MyOrder = () => {
  const { orders, product, activeAddress } = useAppContext();

  return (
    <div className="w-full">
      <div className="flex flex-col items-end w-max mt-16">
        <h3 className="text-3xl font-semibold uppercase">My Orders</h3>
        <div className="w-16 h-0.5 bg-primary rounded-full"></div>
      </div>

      {orders
        .slice()
        .reverse()
        .map((order) => {
          // convert {id: qty} → array with product data
          const itemsArray = Object.entries(order.items)
            .map(([productId, qty]) => {
              const prod = product.find((p) => p._id === productId);
              if (!prod) return null;
              return { ...prod, qty, activeAddress };
            })
            .filter(Boolean);

          const totalAmount = itemsArray.reduce(
            (sum, item) => sum + item.price * item.qty,
            0
          );

          return (
            <div
              key={order.id}
              className="border border-gray-200 rounded px-3 py-2 flex flex-col mt-5"
            >
              {/* ORDER HEADER */}
              <div className="flex flex-col md:flex-row items-start justify-between font-semibold text-md text-gray-500/70">
                <p>Order Id: #{order.id}</p>
                <p>Payment: COD</p>
                <p>Total Amount: ₹{totalAmount}</p>
              </div>

              {/* ORDER ITEMS */}
              {itemsArray.map((item) => (
                <div
                  key={item._id}
                  className="mt-5 mx-2 flex flex-col md:flex-row justify-between gap-2 border-t border-gray-200 pt-4 bg-gray"
                >
                  <div className="flex flex-row gap-4">
                    <div className="bg-gray-200/30 rounded h-20 w-20">
                      <img
                        className="w-full h-full object-contain"
                        src={item.image}
                        alt={item.name}
                      />
                    </div>

                    <div className="flex flex-col">
                      <p className="text-xl font-semibold">{item.name}</p>
                      <p className="text-gray-500/70">
                        Category: {item.category}
                      </p>
                    </div>
                  </div>

                  <div className="text-gray-500/70 text-md">
                    <p>Quantity: {item.qty}</p>
                    <p>Status: Order Placed</p>
                    <p>Date: {new Date().toLocaleDateString()}</p>
                  </div>

                  <div>
                    <p className="text-primary font-bold text-lg">
                      ₹{item.price * item.qty}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
    </div>
  );
};

export default MyOrder;
