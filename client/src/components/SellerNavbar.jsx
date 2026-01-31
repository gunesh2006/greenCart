import React from "react";
import assets from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
const SellerNavbar = () => {
  let {
    navigate,
    sideBarActiveTab,
    setSideBarActiveTab,
    sellerUser,
    setSellerUser,
  } = useAppContext();

  const logout = () => {
    setSellerUser(false);
    navigate("/seller-login");
    toast.success("logged out successfully");
  };
  return (
    <div className="w-full h-[60px] items-center border-b border-gray-200 flex flex-row  justify-between pl-10 pr-5 md:pr-20">
      <div>
        <img
          src={assets.logo}
          className="cursor-pointer"
          onClick={() => (
            navigate("/seller/add-product"), setSideBarActiveTab(1)
          )}
        />
      </div>
      <div className="flex flex-row gap-5">
        <p className="hidden md:block text-gray-500/80">Hii! Admin</p>
        <button
          className="border border-gray-200 rounded-2xl px-4 text-gray-500/80 cursor-pointer hover:bg-primary hover:text-white transition"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default SellerNavbar;
