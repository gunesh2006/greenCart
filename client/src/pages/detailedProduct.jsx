import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import assets from "../assets/assets";
import { useAppContext } from "../context/AppContext";
import RelatedProducts from "../components/relatedProducts";

const DetailedProduct = () => {
  let { id } = useParams();
  let { product, navigate, addToCart } = useAppContext();
  let [detail, setDetail] = useState(null);
  let [i, setI] = useState(0);
  useEffect(() => {
    const findProduct = product.find((product) => product._id === id);
    setDetail(findProduct);
  }, [id, product]);
  return (
    <>
      {detail && (
        <p className="mt-16 mb-3">{`Home/Products/${detail.category}/${detail.name}`}</p>
      )}
      <div>
        <div className="flex flex-col md:w-full md:h-100 md:flex-row md:gap-2 mb-30">
          <div className="md:flex md:flex-row-reverse md:w-1/2 mt-4 gap-3">
            {detail && (
              <div className="w-full h-80 md:h-100 border border-gray-600/20 rounded">
                <img
                  className="w-full h-full object-contain"
                  src={detail.image[i]}
                />
              </div>
            )}
            <div className="flex justify-between mt-3 cursor-pointer md:flex-col md:items-center md:justify-between md:h-100 md:mt-0">
              {detail && (
                <div
                  onClick={() => setI(0)}
                  className="w-15 h-15  sm:w-25 sm:h-25 md:w-20 md:h-20 border border-gray-600/20 rounded"
                >
                  <img
                    className="w-full h-full object-contain"
                    src={detail.image[0]}
                  />
                </div>
              )}
              {detail?.image?.length > 1 && (
                <div
                  onClick={() => setI(1)}
                  className="w-15 h-15  sm:w-25 sm:h-25 md:w-20 md:h-20 border border-gray-600/20 rounded"
                >
                  <img
                    className="w-full h-full object-contain"
                    src={detail.image[1]}
                  />
                </div>
              )}
              {detail?.image?.length > 1 && (
                <div
                  onClick={() => setI(2)}
                  className="w-15 h-15  sm:w-25 sm:h-25 md:w-20 md:h-20 border border-gray-600/20 rounded"
                >
                  <img
                    className="w-full h-full object-contain"
                    src={detail.image[2]}
                  />
                </div>
              )}
              {detail?.image?.length > 1 && (
                <div
                  onClick={() => setI(3)}
                  className="w-15 h-15  sm:w-25 sm:h-25 md:w-20 md:h-20 border border-gray-600/20 rounded"
                >
                  <img
                    className="w-full h-full object-contain"
                    src={detail.image[3]}
                  />
                </div>
              )}
            </div>
          </div>

          <div className=" flex flex-col md:w-1/2 gap-1 px-10 h-100 mt-4">
            <div>
              {detail && (
                <h3 className="text-4xl font-semibold pt-5">{detail.name}</h3>
              )}
            </div>
            <div className="flex items-center gap-0.5 mt-1">
              {Array(5)
                .fill("")
                .map((_, i) => (
                  <img
                    key={i}
                    className="md-w-3.5 w-3"
                    src={i < 4 ? assets.star_icon : assets.star_dull_icon}
                  />
                ))}
              <p>(4)</p>
            </div>
            <div>
              {detail && (
                <p className="mt-3 text-sm line-through text-gray-500/70">
                  MRP: &#8377;{detail.price}
                </p>
              )}
              {detail && (
                <p className="mt-1 font-bold text-2xl text-gray-700">
                  MRP: &#8377;{detail.offerPrice}
                </p>
              )}
              <p className="mt-1 text-sm text-gray-500/70">
                (inclusive all taxes)
              </p>
            </div>
            <div className="mt-3">
              <h2 className="font-semibold text-gray-700">About Product</h2>
              {detail && (
                <ul className="list-disc ml-4 mt-1">
                  <li className="text-gray-500/80">{detail.description[0]}</li>
                  <li className="text-gray-500/80">{detail.description[1]}</li>
                  <li className="text-gray-500/80">{detail.description[2]}</li>
                </ul>
              )}
            </div>
            <div className="flex mt-3 gap-1 justify-around">
              <button
                className="w-1/2 bg-gray-600/20 p-3 rounded cursor-pointer"
                onClick={() => addToCart()}
              >
                Add to Cart
              </button>
              <button
                className="w-1/2 bg-primary p-3 rounded cursor-pointer text-white font-semibold"
                onClick={() => {
                  addToCart();
                  navigate("/cart");
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
        <RelatedProducts />
        <div className="flex items-center w-full h-30 justify-center">
          <button
            onClick={() => navigate("/allproducts")}
            className="bg-primary hover:opacity-90 p-3 rounded cursor-pointer text-white border border-primary"
          >
            See More
          </button>
        </div>
      </div>
    </>
  );
};

export default DetailedProduct;
