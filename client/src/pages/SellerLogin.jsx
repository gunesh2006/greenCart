import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const SellerLogin = () => {
  let [sellerEmail, setSellerEmail] = useState("");
  let [sellerPassword, setSellerPassword] = useState("");
  let { navigate, sellerUser, setSellerUser } = useAppContext();

  const VALID_EMAIL = "guneshsharma51@gmail.com";
  const VALID_PASSWORD = "gunesh123";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sellerEmail == VALID_EMAIL && sellerPassword == VALID_PASSWORD) {
      setSellerUser(true);
      navigate("/seller/add-product");
      scrollTo(0, 0);
      toast.success("login successful");
    } else {
      toast.error("invalid Credentials");
    }
  };
  return (
    <div className="w-full h-screen flex items-center bg-gray-100 justify-center">
      <div className="h-80 border border-gray-300 rounded flex flex-col  ">
        <p className="text-center text-2xl font-bold mt-3">
          <span className="text-primary">Seller</span> Login
        </p>
        <form
          className="flex flex-col items-start px-3 gap-5 mt-3"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col gap-2 w-full">
            <label htmlFor="email">Email</label>
            <input
              type="text"
              name="email"
              value={sellerEmail}
              onChange={(e) => setSellerEmail(e.target.value)}
              placeholder="Enter Email"
              className="w-full p-2 outline-none border border-gray-200 rounded"
            />
          </div>
          <div className="flex flex-col gap-2 w-full">
            <label htmlFor="passsword">Password</label>
            <input
              type="password"
              name="password"
              value={sellerPassword}
              onChange={(e) => setSellerPassword(e.target.value)}
              placeholder="Enter Password"
              className="w-full p-2 outline-none border border-gray-200 rounded"
            />
          </div>
          <button className="w-full p-2 text-white bg-primary cursor-pointer rounded">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default SellerLogin;
