import React from "react";
import { useAppContext } from "../context/AppContext";
import { useParams } from "react-router-dom";
import ProductCard from "./productCard";

const RelatedProducts = () => {
  let { product } = useAppContext();
  let { id } = useParams();
  let activeProduct = product.find((product) => product._id === id);
  let categoryOfIdProduct = activeProduct.category;
  let allRelatedProducts = product.filter(
    (product) => product.category === categoryOfIdProduct && product._id != id
  );
  return (
    <div>
      <div className="flex flex-col items-center justify-center w-full">
        <h3 className="text-3xl font-semibold">Related Products</h3>
        <div className="w-30 h-0.5 bg-primary rounded-full"></div>
      </div>
      <div className="grid grid-col-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 mt-10 gap-3">
        {allRelatedProducts
          .filter((product) => product.inStock)
          .map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
