import React from "react";
import SellerNavbar from "../components/SellerNavbar";
import Sidebar from "../components/Sidebar";
import assets from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import Noseller from "../components/Noseller";

const OrdersPage = () => {
  const { orders, product, sellerUser } = useAppContext();

  // if (!orders || !product) return null;

  return (
    <>
      {sellerUser ? (
        <>
          <SellerNavbar />

          <div className="w-full flex min-h-screen">
            <Sidebar />

            <div className="px-10 pt-5">
              <p className="text-gray-500/90 font-semibold mb-5">Orders List</p>
            </div>
          </div>
        </>
      ) : (
        <Noseller />
      )}
    </>
  );
};

export default OrdersPage;
