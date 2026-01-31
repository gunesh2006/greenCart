import React, { useState, useEffect } from "react";
import ProductCard from "../components/productCard";
import { useAppContext } from "../context/AppContext";

const AllProducts = () => {
  let { product, searchQuery, navigate } = useAppContext();
  let [filteredProduct, setFilterProduct] = useState([]);
  useEffect(() => {
    if (searchQuery.length > 0) {
      setFilterProduct(
        product.filter((product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()),
        ),
      );
    } else {
      setFilterProduct(product);
    }
  }, [product, searchQuery]);
  return (
    <div className="mt-30 flex flex-col">
      <div className="flex flex-col items-end w-max">
        <h3 className="text-3xl font-semibold uppercase">All Products</h3>
        <div className="w-16 h-0.5 bg-primary rounded-full"></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6">
        {filteredProduct
          .filter((product) => product.inStock)
          .map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
      </div>
    </div>
  );
};

export default AllProducts;
