import React from "react";
import { FaLocationCrosshairs } from "react-icons/fa6";
import MapComponent from "../components/MapComponent";
import { useState } from "react";

const Map = () => {
  const [address, setAddress] = useState("");

  return (
    <div className=" flex flex-col md:flex-row gap-5 mt-16">
      <div className="w-full md:w-1/2 h-100 bg-gray-400">
        <MapComponent setAddress={setAddress} />
      </div>

      <div className="flex flex-col items-center justify-center w-full md:w-1/2 h-100 ">
        <input
          type="text"
          name="mapAddress"
          value={address}
          readOnly
          placeholder="Location"
          className="p-3 outline-none border border-gray-200 rounded w-full md:w-3/4"
        ></input>
        <div className="flex w-full md:w-3/4 items-center gap-4  mt-3">
          <hr className="flex-1 border border-gray-100 " />
          <p className="text-gray-500">Or</p>
          <hr className="flex-1 border border-gray-100 " />
        </div>
        <button className="flex w-full md:w-3/4 items-center justify-center mt-5 p-3 bg-gray-200 gap-2 cursor-pointer rounded">
          <FaLocationCrosshairs />
          Use Current Location
        </button>
        <button className="bg-primary w-full text-white p-2 text-md py-3 cursor-pointer md:w-3/4 rounded mt-5">
          Save Address
        </button>
      </div>
    </div>
  );
};

export default Map;
