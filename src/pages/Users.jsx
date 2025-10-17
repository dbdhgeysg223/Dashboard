import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FiEdit, FiTrash2, FiUser } from "react-icons/fi";

const users = [
  { id: 1, name: "Ammar", email: "xyz.ex.com", role: "Admin", status: "Active" },
  { id: 2, name: "Ahmer", email: "xyz.ex.com", role: "Manager", status: "Active" },
  { id: 3, name: "User 1", email: "xyz.ex.com", role: "User", status: "Suspended" },
  { id: 4, name: "User 2", email: "xyz.ex.com", role: "User", status: "Active" },
  { id: 5, name: "Abbas", email: "xyz.ex.com", role: "Designer", status: "Working" },
];

const Users = () => {
  return (
    <div className="flex bg-[#eee] min-h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <div className="p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-[1.4vw] font-semibold text-gray-800 tracking-tight">
              User Management
            </h1>
            <button className="bg-black text-white px-6 py-2 rounded-xl font-medium shadow-md hover:shadow-lg hover:opacity-95 transition">
              + Add User
            </button>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-gradient-to-r from-[#f7f7f7] to-[#f0f0f0] border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left font-medium">User</th>
                  <th className="px-6 py-4 text-left font-medium">Email</th>
                  <th className="px-6 py-4 text-left font-medium">Role</th>
                  <th className="px-6 py-4 text-left font-medium">Status</th>
                  <th className="px-6 py-4 text-center font-medium">Remove</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user, index) => (
                  <tr
                    key={user.id}
                    className={`hover:bg-gray-100 transition`}
                  >
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="p-2 bg-purple-100 text-black rounded-full">
                        <FiUser />
                      </div>
                      <span className="font-medium">{user.name}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1.5 bg-gray-100 rounded-lg text-xs font-medium text-gray-700">
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex justify-center gap-4 text-lg">
                      <button className="text-red-500 hover:text-red-700 transition">
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="text-sm text-gray-500 mt-4 text-center">
            Showing {users.length} users
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
