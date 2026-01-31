import React, { useState } from "react";
import { IoArrowBack } from "react-icons/io5";
import { Navigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
const ForgotPassword = () => {
  let [email, setEmail] = useState("");
  let { navigate } = useAppContext();
  let [isOtpPage, setIsOtpPage] = useState(false);
  let [otp, setOtp] = useState("");
  return (
    <>
      {!isOtpPage ? (
        <div className="h-screen w-full flex flex-col justify-center items-center">
          <div className=" bg-primary-dull/10 rounded">
            <div className="flex flex-row items-center justify-center p-3">
              <span>
                <IoArrowBack
                  className="cursor-pointer"
                  onClick={() => {
                    navigate("/login");
                  }}
                />
              </span>
              <h3 className="text-3xl p-4">Email Verification</h3>
            </div>
            <div className="flex flex-col p-3">
              <form className="flex flex-col">
                <label htmlFor="email">Email</label>
                <input
                  type="text"
                  placeholder="Enter Email"
                  name="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                  className="p-3 border border-gray-600/30 rounded mt-1 outline-primary"
                  required
                />
                <button
                  onClick={() => {
                    setIsOtpPage(true);
                  }}
                  className="bg-primary p-3 mt-4 rounded text-white cursor-pointer"
                >
                  Send OTP
                </button>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-screen w-full flex flex-col justify-center items-center">
          <div className=" bg-primary-dull/10 rounded">
            <div className="flex flex-row items-center justify-center p-3">
              <span>
                <IoArrowBack
                  className="cursor-pointer"
                  onClick={() => {
                    setIsOtpPage(false);
                  }}
                />
              </span>
              <h3 className="text-3xl p-4">Email Verification</h3>
            </div>
            <div className="flex flex-col p-3">
              <form className="flex flex-col">
                <label htmlFor="otp">OTP</label>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  name="otp"
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value);
                  }}
                  className="p-3 border border-gray-600/30 rounded mt-1 outline-primary"
                  required
                />
                <button className="bg-primary p-3 mt-4 rounded text-white cursor-pointer">
                  Verify OTP
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ForgotPassword;
