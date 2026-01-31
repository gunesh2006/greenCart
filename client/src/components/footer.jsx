import React from "react";
import { NavLink } from "react-router-dom";
import assets from "../assets/assets";

const Footer = () => {
  return (
    <div className="w-full bg-primary-dull/10">
      <div className=" p-10 flex flex-col mt-30 md:flex-row md:justify-around">
        <div className="flex-1">
          <img src={assets.logo} />
          <p className="text-gray-600 mt-2">
            We deliver fresh groceries and snacks straight to your door. Trusted
            by thousands, we aim to make your shopping experience simple and
            affordable.
          </p>
        </div>
        {/* quick links */}
        <div className="mt-4 flex-1 sm:flex sm:flex-row sm:justify-between md:flex md:flex-row md:justify-around">
          <div className="mt-2">
            <h2 className="font-semibold">Quick Links</h2>
            <div className="flex flex-col mt-2 text-gray-600">
              <NavLink>Home</NavLink>
              <NavLink>Best Sellers</NavLink>
              <NavLink>Offers & Deals</NavLink>
              <NavLink>Contact Us</NavLink>
              <NavLink>FAQs</NavLink>
            </div>
          </div>
          {/* Need Help */}
          <div className="mt-2">
            <h2 className="font-semibold">Need Help?</h2>
            <div className="flex flex-col mt-2 text-gray-600">
              <NavLink>Delievery Information</NavLink>
              <NavLink>Return & Refund Policy</NavLink>
              <NavLink>Payment Methods</NavLink>
              <NavLink>Track Your Order</NavLink>
              <NavLink>Contact Us</NavLink>
            </div>
          </div>
          {/* follow us */}
          <div className="mt-2">
            <h2 className="font-semibold">Follow Us</h2>
            <div className="flex flex-col mt-2 text-gray-600">
              <NavLink>Instagram</NavLink>
              <NavLink>Github</NavLink>
              <NavLink>Facebook</NavLink>
              <NavLink>Linkedin</NavLink>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center flex-col">
        <hr className="w-3/4 border-gray-400" />
        <p className="mt-3 mb-3 text-gray-600 p-2">
          Copyright 2025 &copy;. All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
