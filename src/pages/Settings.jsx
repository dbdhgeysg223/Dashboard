import React from "react";
import "../index.css";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const Settings = () => {
  return (
    <div className="flex h-screen w-screen bg-[#eee]">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <div className="p-8">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h1 className="text-[1.5vw] font-semibold mb-6">Settings</h1>
            <div className="space-y-6 text-[0.95vw] text-gray-700">
              <div>
                <p className="font-semibold mb-2">Theme</p>
                <select className="border rounded-lg px-4 py-2 w-[200px] outline-none">
                  <option>Light</option>
                  <option>Dark</option>
                  <option>System Default</option>
                </select>
              </div>

              <div>
                <p className="font-semibold mb-2">Language</p>
                <select className="border rounded-lg px-4 py-2 w-[200px] outline-none">
                  <option>English</option>
                  <option>Spanish</option>
                  <option>French</option>
                </select>
              </div>

              <button className="mt-6 bg-black text-white px-6 py-2 rounded-xl hover:bg-[#333] transition-all">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
