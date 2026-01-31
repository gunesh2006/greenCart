import Noseller from "../components/Noseller";
import SellerNavbar from "../components/SellerNavbar";
import Sidebar from "../components/Sidebar";
import { useAppContext } from "../context/AppContext";
import { useState, useEffect } from "react";

const ProductListPage = () => {
  const { product, sellerUser } = useAppContext();
  const [products, setProducts] = useState(product);

  useEffect(() => {
    setProducts(product);
  }, [product]);

  const toggleStock = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p._id === id ? { ...p, inStock: !p.inStock } : p))
    );
  };

  if (!sellerUser) return <Noseller />;

  return (
    <>
      <SellerNavbar />
      <div className="w-full flex flex-row h-screen">
        <Sidebar />

        <div className="px-10 pt-10 w-full">
          <p className="font-semibold text-md text-gray-800/90">All Products</p>

          <div className="mt-5 border border-gray-200 rounded-md overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] bg-gray-100 border-b border-gray-200">
              <div className="px-4 py-3 font-medium">Product</div>
              <div className="px-4 py-3 font-medium">Category</div>
              <div className="px-4 py-3 font-medium hidden md:block">
                Selling Price
              </div>
              <div className="px-4 py-3 font-medium">In Stock</div>
            </div>

            {/* Rows */}
            {products.map((p) => (
              <div
                key={p._id}
                className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-gray-200 items-center"
              >
                <div className="px-4 py-3 flex gap-2">
                  <div className="h-20 w-20 bg-gray-100 rounded">
                    <img
                      src={p.image[0]}
                      className="object-contain h-full w-full"
                      alt={p.name}
                    />
                  </div>
                  <div className="mt-7 hidden md:block text-sm">{p.name}</div>
                </div>

                <div className="px-4 py-3 text-sm">{p.category}</div>

                <div className="px-4 py-3 hidden md:block text-sm">
                  ₹ {p.offerPrice}
                </div>

                {/* Toggle */}
                <div className="px-4 py-3">
                  <div
                    onClick={() => toggleStock(p._id)}
                    className={`w-10 h-5 rounded-2xl flex items-center cursor-pointer transition ${
                      p.inStock
                        ? "bg-blue-600 justify-end"
                        : "bg-gray-200 justify-start"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white border transition ${
                        p.inStock ? "border-blue-600" : "border-gray-200"
                      }`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductListPage;
