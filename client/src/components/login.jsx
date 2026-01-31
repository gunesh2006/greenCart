import React, { useState } from "react";
import assets from "../assets/assets";
import { NavLink } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { FaArrowLeft } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";

const Login = () => {
  let { isSignupPage, setIsSignupPage } = useAppContext();
  let { isPasswordShown, setIsPasswordShown } = useAppContext();
  let { isConfirmPasswordShown, setIsConfirmPasswordShown } = useAppContext();
  let [loginPassword, setLoginPassword] = useState("");
  let [email, setEmail] = useState("");
  let [signupPassword, setSignUpPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let [fullName, setFullName] = useState("");
  return (
    <>
      {!isSignupPage ? (
        <div className="flex flex-col w-screen md:flex-row">
          <div className="h-50 w-screen md:h-screen md:w-1/4">
            <img
              src={assets.login_banner_sm}
              className="w-full h-full object-cover md:hidden"
            />
            <img
              src={assets.login_banner}
              className="hidden md:h-full md:w-full md:object-cover md:block"
            />
          </div>
          <div className="flex items-center justify-center w-screen h-screen">
            <div className="flex flex-col items-center justify-center bg-primary-dull/10 rounded">
              <h3 className="uppercase text-center font-semibold text-3xl mt-3">
                User Login
              </h3>
              <div className="m-5">
                <form className="flex flex-col">
                  <label htmlFor="email" className="p-2">
                    Email
                  </label>
                  <input
                    placeholder="Type Email"
                    type="text"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded p-2 border border-gray-600/20 outline-primary"
                    required
                  />
                  <label htmlFor="password" className="p-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      placeholder="password"
                      type={isPasswordShown ? "text" : "password"}
                      className="rounded p-2 border border-gray-600/20 outline-primary"
                      value={loginPassword}
                      name="password"
                      onChange={(e) => {
                        setLoginPassword(e.target.value);
                      }}
                      required
                    />
                    {!isPasswordShown ? (
                      <FaRegEye
                        className="absolute right-4 top-3 cursor-pointer"
                        onClick={() => {
                          setIsPasswordShown(true);
                        }}
                      />
                    ) : (
                      <FaRegEyeSlash
                        className="absolute right-4 top-3 cursor-pointer"
                        onClick={() => {
                          setIsPasswordShown(false);
                        }}
                      />
                    )}
                  </div>
                  <p className="text-sm mt-1">
                    <NavLink
                      to={"/forgot_password"}
                      style={{ color: "#00008B" }}
                    >
                      forgot_Password?
                    </NavLink>
                  </p>
                  <p className="mt-3 text-sm">
                    Doesn't have an account?{" "}
                    <NavLink
                      style={{ color: "gray", textDecoration: "underline" }}
                      onClick={() => {
                        setIsSignupPage(true);
                      }}
                    >
                      Create One
                    </NavLink>
                  </p>
                  <button className="bg-primary text-white p-3 mt-3 rounded cursor-pointer font-semibold text-lg">
                    Login
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col w-screen md:flex-row">
          <div className="h-50 w-screen md:h-screen md:w-1/4">
            <img
              src={assets.login_banner_sm}
              className="w-full h-full object-cover md:hidden"
            />
            <img
              src={assets.login_banner}
              className="hidden md:h-full md:w-full md:object-cover md:block"
            />
          </div>
          <div className="flex items-center justify-center w-screen h-screen">
            <div className="flex flex-col items-center justify-center bg-primary-dull/10 rounded">
              <div className="flex justify-between items-center">
                <h3 className="uppercase flex items-center gap-2 font-semibold text-3xl mt-4">
                  <span
                    className="font-normal hover:-translate-x-1 cursor-pointer"
                    onClick={() => {
                      setIsSignupPage(false);
                    }}
                  >
                    <FaArrowLeft />
                  </span>
                  User SignUp
                </h3>
              </div>
              <div className="m-5">
                <form className="flex flex-col">
                  <label htmlFor="fullName" className="p-2">
                    Full Name
                  </label>
                  <input
                    placeholder="Type Name"
                    type="text"
                    name="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="rounded p-2 border border-gray-600/20 outline-primary"
                    required
                  />
                  <label htmlFor="Email" className="p-2">
                    Email
                  </label>
                  <input
                    placeholder="Type Email"
                    type="text"
                    name="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="rounded p-2 border border-gray-600/20 outline-primary"
                    required
                  />
                  <div className="relative w-full">
                    <label htmlFor="password" className="p-2 block">
                      Create Password
                    </label>
                    <input
                      placeholder="Type password"
                      name="password"
                      type={isPasswordShown ? "text" : "password"}
                      className="rounded p-2 border border-gray-600/20 w-full outline-primary"
                      value={signupPassword}
                      onChange={(e) => {
                        setSignUpPassword(e.target.value);
                      }}
                      required
                    />
                    {!isPasswordShown ? (
                      <FaRegEye
                        className="absolute right-4 top-13 cursor-pointer"
                        onClick={() => {
                          setIsPasswordShown(true);
                        }}
                      />
                    ) : (
                      <FaRegEyeSlash
                        className="absolute right-4 top-13 cursor-pointer"
                        onClick={() => {
                          setIsPasswordShown(false);
                        }}
                      />
                    )}
                  </div>
                  <div className="relative w-full">
                    <label htmlFor="Cpassword" className="p-2 block">
                      Confirm Password
                    </label>
                    <input
                      placeholder="Type password"
                      name="Cpassword"
                      type={isPasswordShown ? "text" : "password"}
                      className="rounded p-2 border border-gray-600/20 w-full outline-primary"
                      value={confirmPassword}
                      onChange={() => {
                        setConfirmPassword(e.target.value);
                      }}
                      required
                    />
                    {!isConfirmPasswordShown ? (
                      <FaRegEye
                        className="absolute right-4 top-13 cursor-pointer"
                        onClick={() => {
                          setIsConfirmPasswordShown(true);
                        }}
                      />
                    ) : (
                      <FaRegEyeSlash
                        className="absolute right-4 top-13 cursor-pointer"
                        onClick={() => {
                          setIsConfirmPasswordShown(false);
                        }}
                      />
                    )}
                  </div>
                  <button className="bg-primary text-white p-3 mt-3 rounded cursor-pointer font-semibold text-lg">
                    Signup
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
