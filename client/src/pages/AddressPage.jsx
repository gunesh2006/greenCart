import React from "react";
import assets from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import { LuMapPin } from "react-icons/lu";
import { v4 as uuidv4 } from "uuid";

const AddressPage = () => {
  let { formData, setFormData, navigate, setActiveAddress } = useAppContext();
  function handleInputChange(e) {
    setFormData((prev) => {
      return { ...prev, [e.target.name]: e.target.value };
    });
  }
  function handleSubmit(e) {
    e.preventDefault();
    setActiveAddress({ id: uuidv4(), ...formData });
    toast.success("Address Saved Successfully");
    navigate("/cart");
    setFormData({
      firstname: "",
      lastname: "",
      email: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
      country: "",
      phone: "",
    });
  }

  return (
    <div className="w-full">
      <h3 className="text-3xl font-semibold mt-16 text-gray-400">
        Add Shipping <span className="text-primary">Address</span>
      </h3>
      <div className="flex flex-col md:flex-row-reverse justify-between">
        <div className="max-w-md mt-5">
          <img className="w-full" src={assets.add_address_iamge} />
        </div>
        <div className="flex-1 max-w-md mt-10">
          <form className="grid grid-cols-2 gap-2" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="First Name"
              name="firstname"
              className="p-2 border border-gray-300 rounded mt-2 outline-none"
              onChange={handleInputChange}
              value={formData.firstname}
              required
            ></input>
            <input
              type="text"
              placeholder="Last Name"
              name="lastname"
              className="p-2 border border-gray-300 rounded mt-2 outline-none"
              onChange={handleInputChange}
              value={formData.lastname}
              required
            ></input>

            <input
              type="text"
              placeholder="Email Address"
              name="email"
              className="p-2 border border-gray-300 rounded mt-2 col-span-2 outline-none"
              onChange={handleInputChange}
              value={formData.email}
              required
            ></input>
            <input
              type="text"
              placeholder="Street"
              name="street"
              className="p-2 border border-gray-300 rounded mt-2 col-span-2 outline-none"
              onChange={handleInputChange}
              value={formData.street}
              required
            ></input>
            <input
              type="text"
              placeholder="City"
              name="city"
              className="p-2 border border-gray-300 rounded mt-2 outline-none"
              onChange={handleInputChange}
              value={formData.city}
              required
            ></input>
            <input
              type="text"
              placeholder="State"
              name="state"
              className="p-2 border border-gray-300 rounded mt-2 outline-none"
              onChange={handleInputChange}
              value={formData.state}
              required
            ></input>
            <input
              type="number"
              placeholder="PinCode"
              name="pincode"
              min={110001}
              max={999999}
              className="p-2 border border-gray-300 rounded mt-2 outline-none"
              onChange={handleInputChange}
              value={formData.pincode}
              required
            ></input>
            <input
              type="text"
              placeholder="Country"
              name="country"
              className="p-2 border border-gray-300 rounded mt-2 outline-none"
              onChange={handleInputChange}
              value={formData.country}
              required
            ></input>
            <input
              type="text"
              placeholder="Phone"
              name="phone"
              className="p-2 border border-gray-300 rounded mt-2 col-span-2 outline-none"
              onChange={handleInputChange}
              value={formData.phone}
              required
            ></input>

            <div className="flex w-full items-center gap-4 col-span-2 mt-3">
              <hr className="flex-1 border border-gray-400 " />
              <p className="text-gray-500">Or</p>
              <hr className="flex-1 border border-gray-400 " />
            </div>
            <div
              onClick={() => navigate("/address/map")}
              className="w-full h-10 bg-gray-100 cursor-pointer col-span-2"
            >
              <p className="flex gap-2 items-center justify-center pt-2 text-primary font-semibold ">
                <LuMapPin /> Select from Map
              </p>
            </div>
            <button className="bg-primary text-white p-2 text-md py-3 cursor-pointer col-span-2 mt-5">
              Save Address
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddressPage;
