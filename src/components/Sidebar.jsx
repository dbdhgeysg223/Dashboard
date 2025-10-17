import React from 'react';
import { FiHome, FiLogOut } from 'react-icons/fi';
import { AiFillProduct } from 'react-icons/ai';
import { FaRegUserCircle as Profile, FaGithub } from 'react-icons/fa';
import { LuSettings } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import png from '../assets/png.png';

const Sidebar = () => {
  const sideBarElements = [
    { name: 'Dashboard', link: '/', icon: <FiHome /> },
    { name: 'Product', link: '/product', icon: <AiFillProduct /> },
    { name: 'Users', link: '/users', icon: <Profile /> },
    { name: 'Github User Finder', link: '/github', icon: <FaGithub /> },
  ];

  return (
    <div className="sidebar h-[100vh] w-[5vw] bg-[#222] flex flex-col justify-between items-center py-[2.5%] text-white">
      <Link to="/">
        <div className="cursor-pointer relative bg-blue-500 h-[5vh] w-[5vh] rounded-full flex items-center justify-center">
          <div className="w-[2.5vh] h-[2.5vh] bg-white rounded-full"></div>
        </div>
      </Link>

      <div className="elements flex flex-col gap-[1.5vh] -translate-y-[20%]">
        {sideBarElements.map((element, index) => (
          <Link
            to={element.link}
            key={index}
            className="p-4 hover:bg-[#444] rounded-lg transition-colors duration-200 flex items-center justify-center text-[1.5vw]"
          >
            {element.icon}
          </Link>
        ))}
      </div>

      <div className="last text-[1.3vw] flex flex-col gap-4">
        <Link to='/logout'><FiLogOut className="cursor-pointer hover:text-red-500 transition-all duration-150" /></Link>
        <Link to='/settings'><LuSettings className="cursor-pointer hover:text-red-500 transition-all duration-150" /></Link>
      </div>
    </div>
  );
};

export default Sidebar;
