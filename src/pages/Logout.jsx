import React from 'react'
import { Link } from 'react-router-dom'

const Logout = () => {
  return (
    <div className="h-[100vh] w-full bg-[#eee] flex items-center justify-center flex-col">
        <div className="text-[2vw] font-bold">You Are Logout Now</div>
        <Link to='/'><div className="cursor-pointer mt-[1vw] px-6 py-3 rounded-full bg-black text-white">Click Here To Sign In Again</div></Link>
    </div>
  )
}

export default Logout