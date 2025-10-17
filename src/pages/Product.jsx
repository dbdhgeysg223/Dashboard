import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FiEdit } from "react-icons/fi";
import { FiTrash2 } from "react-icons/fi";
import { FiSmartphone } from "react-icons/fi";
import { FiHeadphones } from "react-icons/fi";
import { FiWatch } from "react-icons/fi";
import { FiMonitor } from "react-icons/fi";
import { FiSpeaker } from "react-icons/fi";
import { FiTablet } from "react-icons/fi";

const products = [
  { id: 1, name: "Smartphone", price: "$699", stock: 45, icon: <FiSmartphone /> },
  { id: 2, name: "Wireless Headphones", price: "$199", stock: 30, icon: <FiHeadphones /> },
  { id: 3, name: "Smartwatch", price: "$249", stock: 25, icon: <FiWatch /> },
  { id: 4, name: "Laptop", price: "$1099", stock: 12, icon: <FiMonitor /> },
  { id: 5, name: "Bluetooth Speaker", price: "$89", stock: 50, icon: <FiSpeaker /> },
  { id: 6, name: "Tablet", price: "$399", stock: 20, icon: <FiTablet /> },
];

const Product = () => {
  return (
    <div className="flex bg-[#eee] min-h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-bold text-gray-800">Product Management</h1>
            <button className="bg-black text-white px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition">
              + Add Product
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {products.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-3 flex flex-col items-center text-center"
              >
                <div className="text-4xl text-black mb-2">{item.icon}</div>
                <h2 className="text-sm font-semibold text-gray-700 truncate">{item.name}</h2>
                <p className="text-gray-500 text-sm">{item.price}</p>
                <p className="text-xs text-gray-400 mt-1">Stock: {item.stock}</p>

                <div className="flex justify-center items-center gap-4 mt-2 text-xs">
                  <button className="flex items-center gap-1 text-blue-500 hover:text-blue-700 transition">
                    <FiEdit /> Edit
                  </button>
                  <button className="flex items-center gap-1 text-red-500 hover:text-red-700 transition">
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
