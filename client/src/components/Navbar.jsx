import React, { useEffect } from "react";
import assets from "../assets/assets";
import { NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

function Navbar() {
  const [open, setOpen] = React.useState(false);
  let {
    user,
    setShowUserLogin,
    setUser,
    navigate,
    searchQuery,
    setSearchQuery,
    cartTotalCount,
  } = useAppContext();
  function logout() {
    setUser(null);
  }
  useEffect(() => {
    if (searchQuery.length > 0) {
      navigate("/allproducts");
    }
  }, [searchQuery]);
  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white relative transition-all">
      <NavLink to={"/"}>
        <img src={assets.logo} alt="logo" onClick={() => setOpen(false)}></img>
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden sm:flex items-center gap-8">
        <p className="text-sm border border-gray-300 px-2 py-1 rounded-2xl text-gray-700 hover:bg-primary hover:text-white">
          <NavLink to={"/seller-login"}>seller login</NavLink>
        </p>
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/allproducts"}>All Products</NavLink>
        <NavLink to={"/"}>Contact</NavLink>

        <div className="hidden lg:flex items-center text-sm gap-2 border border-gray-300 px-3 rounded-full">
          <input
            className="py-1.5 w-full bg-transparent outline-none placeholder-gray-500"
            type="text"
            placeholder="Search products"
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <img
            src={assets.search_icon}
            alt="searchIcon"
            className="cursor-pointer"
          />
        </div>

        <div className="relative cursor-pointer">
          <NavLink to={"/cart"}>
            <img src={assets.nav_cart_icon} alt="cartIcon" />
          </NavLink>
          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full">
            {cartTotalCount()}
          </button>
        </div>

        {!user ? (
          <button
            onClick={() => navigate("login")}
            className="cursor-pointer px-8 py-2 bg-primary hover:bg-primary-dull transition text-white rounded-full"
          >
            Login
          </button>
        ) : (
          <div className="relative group">
            <img
              src={assets.profile_icon}
              alt="profileIcon"
              className="w-10 cursor-pointer"
            ></img>
            <ul className="hidden group-hover:block absolute top-10 right-0 bg-white shadow border border-gray-200 py-2.5 w-30 rounded-md text-sm z-40">
              <li
                onClick={() => navigate("myOrders")}
                className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer"
              >
                MyOrders
              </li>
              <li
                onClick={logout}
                className="p-1.5 pl-3 hover:bg-primary/10 cursor-pointer"
              >
                Logout
              </li>
            </ul>
          </div>
        )}
      </div>

      <div className="flex items-center gap-6 sm:hidden">
        <div className="relative cursor-pointer">
          <NavLink to={"/cart"}>
            <img src={assets.nav_cart_icon} alt="cartIcon" />
          </NavLink>
          <button className="absolute -top-2 -right-3 text-xs text-white bg-primary w-[18px] h-[18px] rounded-full">
            {cartTotalCount()}
          </button>
        </div>
        <button
          onClick={() => (open ? setOpen(false) : setOpen(true))}
          aria-label="Menu"
        >
          {/* Menu Icon SVG */}
          <img src={assets.menu_icon} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${
          open ? "flex" : "hidden"
        } absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm md:hidden z-40`}
      >
        <NavLink to={"/"} onClick={() => setOpen(false)}>
          Home
        </NavLink>
        <NavLink to={"/allproducts"} onClick={() => setOpen(false)}>
          All Products
        </NavLink>
        {user && <NavLink to={"/myOrders"}>MyOrders</NavLink>}
        <NavLink to={"/"} onClick={() => setOpen(false)}>
          Contact
        </NavLink>
        {!user ? (
          <button
            onClick={() => navigate("login")}
            className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm"
          >
            Login
          </button>
        ) : (
          <button
            onClick={logout}
            className="cursor-pointer px-6 py-2 mt-2 bg-primary hover:bg-primary-dull transition text-white rounded-full text-sm"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
export default Navbar;
