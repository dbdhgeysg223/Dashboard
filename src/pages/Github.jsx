import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { FiSearch } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

const Github = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!username.trim()) return;
    setError("");
    setUser(null);

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      const data = await response.json();
      if (data.message === "Not Found") {
        setError("User not found!");
      } else {
        setUser(data);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="flex h-screen w-screen bg-[#eee]">
      <Sidebar />
      <div className="flex flex-col flex-1">
        <Navbar />
        <div className="p-8">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-md">
            <div className="flex items-center gap-3 w-full">
              <FiSearch className="text-gray-500 text-[1.5vw]" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Search GitHub username..."
                className="flex-1 bg-transparent outline-none text-[1vw]"
              />
            </div>
            <button
              onClick={handleSearch}
              className="bg-black text-white px-6 py-2 rounded-xl hover:bg-[#333] transition-all text-[0.9vw]"
            >
              Search
            </button>
          </div>

          {error && (
            <p className="mt-10 text-center text-red-500 text-[1vw] font-medium">{error}</p>
          )}

          {!user && !error && (
            <p className="mt-10 text-center text-gray-500 text-[1vw]">
              Search for a GitHub username to view their profile.
            </p>
          )}

          {user && (
            <div className="mt-8 flex gap-8">
              <div className="w-[30%] bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center text-center">
                <img
                  src={user.avatar_url}
                  alt="avatar"
                  className="w-[120px] h-[120px] rounded-full border-4 border-[#eee]"
                />
                <h2 className="mt-3 text-[1.5vw] font-semibold">{user.name}</h2>
                <p className="text-gray-600 text-[1vw]">@{user.login}</p>
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-[#333] hover:text-black text-[0.9vw]"
                >
                  <FaGithub /> View Profile
                </a>

                <div className="flex justify-around w-full mt-5 text-[0.9vw]">
                  <div>
                    <p className="font-bold">{user.public_repos}</p>
                    <p className="text-gray-500">Repos</p>
                  </div>
                  <div>
                    <p className="font-bold">{user.followers}</p>
                    <p className="text-gray-500">Followers</p>
                  </div>
                  <div>
                    <p className="font-bold">{user.following}</p>
                    <p className="text-gray-500">Following</p>
                  </div>
                </div>
              </div>

              <div className="flex-1 bg-white p-6 rounded-2xl shadow-lg">
                <h3 className="text-[1.2vw] font-semibold mb-4 border-b pb-2">Bio</h3>
                <p className="text-gray-700 text-[0.95vw] leading-relaxed">
                  {user.bio || "No bio available."}
                </p>

                <div className="mt-6">
                  <h3 className="text-[1.2vw] font-semibold mb-4 border-b pb-2">Info</h3>
                  <div className="grid grid-cols-2 gap-4 text-[0.9vw] text-gray-700">
                    <p>
                      <span className="font-semibold">Company:</span>{" "}
                      {user.company || "—"}
                    </p>
                    <p>
                      <span className="font-semibold">Location:</span>{" "}
                      {user.location || "—"}
                    </p>
                    <p>
                      <span className="font-semibold">Blog:</span>{" "}
                      {user.blog ? (
                        <a
                          href={user.blog}
                          className="text-blue-500 hover:underline"
                        >
                          {user.blog}
                        </a>
                      ) : (
                        "—"
                      )}
                    </p>
                    <p>
                      <span className="font-semibold">Twitter:</span>{" "}
                      {user.twitter_username ? (
                        <a
                          href={`https://twitter.com/${user.twitter_username}`}
                          className="text-blue-500 hover:underline"
                        >
                          @{user.twitter_username}
                        </a>
                      ) : (
                        "—"
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Github;
