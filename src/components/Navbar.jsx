import React from 'react'
import { LuChartColumnIncreasing } from 'react-icons/lu';
import { FaFacebook } from 'react-icons/fa';
import { FaRegBell } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className='flex items-center justify-between px-16 py-4'>
            <div className="logo text-[2vw] font-semibold">Analytics</div>
            <div className="w-[20%] py-2.5 px-3 rounded-full flex items-center bg-[#fafafa]/90 text-[.8vw] font-semibold">
                <FaFacebook className='text-[1vw] mr-[.8vw] ml-[.3vw] text-blue-700'></FaFacebook> Follow us on Facebook
            </div>
            <div onClick={() => alert('User No Contact Person Is Available Right Now You Can Try Later')} className="cursor-pointer w-[10%] h-[2.3vw] text-white font-semibold text-[1vw] bg-black rounded-full grid place-items-center">
                Contact Us
            </div>
            <div className="notification text-[1.5vw] cursor-pointer relative">
                <Link to='/notification'><FaRegBell></FaRegBell></Link>
                <div className="w-[.8vw] h-[.8vw] bg-red-500 rounded-full absolute top-[-10%] right-[-10%] border-[2px] border-white"></div>
            </div>
        </nav>
    )
}

export default Navbar