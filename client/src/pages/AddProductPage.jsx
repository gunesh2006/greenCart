import SellerNavbar from "../components/SellerNavbar";
import Sidebar from "../components/Sidebar";

import assets from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import Noseller from "../components/Noseller";

const AddProductPage = () => {
  let { sellerUser } = useAppContext();
  return (
    <>
      {sellerUser ? (
        <>
          <SellerNavbar />
          <div className="w-full flex flex-row h-screen">
            <Sidebar />
            <div className="px-10 pt-15">
              <p className="text-gray-500/90">Add Image</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mt-3">
                <div className="h-15 w-25 bg-gray-200">
                  <img
                    src={assets.upload_area}
                    className="h-full w-full object-contain cursor-pointer"
                  />
                </div>
                <div className="h-15 w-25 bg-gray-200">
                  <img
                    src={assets.upload_area}
                    className="h-full w-full object-contain cursor-pointer"
                  />
                </div>
                <div className="h-15 w-25 bg-gray-200">
                  <img
                    src={assets.upload_area}
                    className="h-full w-full object-contain cursor-pointer"
                  />
                </div>
                <div className="h-15 w-25 bg-gray-200">
                  <img
                    src={assets.upload_area}
                    className="h-full w-full object-contain cursor-pointer"
                  />
                </div>
              </div>
              <form className="flex flex-col mt-4 gap-4 max-w-120">
                <div className="w-full gap-1 flex flex-col">
                  <label htmlFor="productName" className="text-gray-500/90">
                    Product Name
                  </label>
                  <input
                    type="text"
                    name="productName"
                    placeholder="Product Name"
                    className="w-full outline-none p-2 border border-gray-200 rounded"
                  />
                </div>
                <div className="w-full flex gap-1 flex-col">
                  <label
                    htmlFor="productDescription"
                    className="text-gray-500/90"
                  >
                    Product Description
                  </label>
                  <textarea
                    name="productDescription"
                    className="w-full outline-none p-2 border border-gray-200 h-20 rounded"
                    placeholder="product description"
                  />
                </div>
                <div className="w-full flex gap-1 flex-col">
                  <label htmlFor="productCategory" className="text-gray-500/90">
                    Product Category
                  </label>
                  <select
                    className="w-full outline-none p-2 border border-gray-200 rounded text-gray-500/90"
                    name="productCategory"
                  >
                    {[
                      "Select Category",
                      "Vegetables",
                      "Fruits",
                      "Drinks",
                      "Instant",
                      "Dairy",
                      "Bakery",
                      "Grains",
                    ].map((c) => (
                      <option>{c}</option>
                    ))}
                  </select>
                </div>
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label htmlFor="productPrice" className="text-gray-500/90">
                      Product Price
                    </label>
                    <input
                      type="text"
                      name="productPrice"
                      placeholder="0"
                      className="w-full outline-none p-2 border border-gray-200 rounded"
                    />
                  </div>
                  <div>
                    <label htmlFor="offerPrice" className="text-gray-500/90">
                      Offer Price
                    </label>
                    <input
                      type="text"
                      name="offerPrice"
                      placeholder="0"
                      className="w-full outline-none p-2 border border-gray-200 rounded"
                    />
                  </div>
                </div>
                <button className="p-1 text-white bg-primary hover:bg-primary-dull rounded py-2 cursor-pointer mt-3">
                  Add
                </button>
              </form>
            </div>
          </div>
        </>
      ) : (
        <Noseller />
      )}
    </>
  );
};

export default AddProductPage;
