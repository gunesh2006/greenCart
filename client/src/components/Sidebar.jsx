import React, { useState } from "react";

import { RiAddBoxLine } from "react-icons/ri";
import { BsListCheck } from "react-icons/bs";
import { GiCardboardBox } from "react-icons/gi";
import { useAppContext } from "../context/AppContext";

const Sidebar = () => {
  let [showAsMainDiv, setShowAsMainDiv] = useState(1);
  let { sideBarActiveTab, setSideBarActiveTab, navigate } = useAppContext();
  return (
    <div className="w-1/5 min-h-screen border-r border-gray-200 flex flex-col">
      {[
        {
          idx: 1,
          icon: <RiAddBoxLine />,
          text: "Add Product",
          linkto: "/seller/add-product",
        },
        {
          idx: 2,
          icon: <BsListCheck />,
          text: "Product List",
          linkto: "/seller/product-list",
        },
        {
          idx: 3,
          icon: <GiCardboardBox />,
          text: "Orders",
          linkto: "/seller/orders",
        },
      ].map((i) => (
        <div
          onClick={() => (navigate(i.linkto), setSideBarActiveTab(i.idx))}
          className={
            sideBarActiveTab == i.idx
              ? "w-full py-2 px-4 sm:px-10 flex items-center gap-3 text-lg mt-5 cursor-pointer bg-primary/20 border-r-6 border-primary"
              : "w-full py-2 px-4 sm:px-10 flex items-center gap-3 text-lg mt-5 cursor-pointer hover:bg-gray-200"
          }
        >
          <p className="text-2xl text-gray-800/80">{i.icon}</p>
          <p className="hidden sm:flex text-gray-800/80">{i.text}</p>
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
