import React from "react";

const NewsLetter = () => {
  return (
    <div className="mt-16">
      <h3 className="font-extrabold text-center sm:text-2xl md:text-3xl lg:text-4xl">
        Never Miss a Deal!
      </h3>
      <p className="text-center text-md text-gray-500 mt-3  md:text-xl lg:text-2xl">
        Subscribe to get the latest offers, new arrivals, and exclusive
        discounts
      </p>
      <div className="flex justify-center w-full mb-5 mt-3">
        <div className="flex w-full max-w-lg h-13">
          <input
            type="text"
            placeholder="Enter Email Id"
            className="flex-1 pl-3 rounded-l-md focus:outline-none border border-gray-300"
          />
          <button className="bg-primary text-white px-5 rounded-r-md cursor-pointer">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
