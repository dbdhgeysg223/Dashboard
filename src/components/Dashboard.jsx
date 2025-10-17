import React from 'react'
import { FaFacebook } from 'react-icons/fa';
import { FaRegBell } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { BsThreeDots } from 'react-icons/bs';
import { LuChartColumnIncreasing } from 'react-icons/lu';
import { LiaCommentSolid } from 'react-icons/lia';
import { FaRegClipboard } from 'react-icons/fa';
import { AiFillLike } from 'react-icons/ai';

const Dashboard = ({Navbar}) => {
    const items = [
        { name: "Product A", progress: 90 },
        { name: "Product B", progress: 75 },
        { name: "Product C", progress: 60 },
        { name: "Product D", progress: 85 },
        { name: "Product E", progress: 70 },
    ];

    return (
        <div className="bg-red-[#eee] h-full w-[95vw]">
            {Navbar}
            <div className="main h-[87vh] w-full flex justify-between">
                <div className="div1 h-full w-[65%] px-3 pl-8 py-4">
                    <div className="Graph h-[50%] w-full flex gap-8 items-center justify-between">
                        <div className="relative w-[45%] h-full p-6 rounded-[1vw] bg-gradient-to-br from-[#ff7e5f] via-[#fc466b] to-[#6a11cb] text-white overflow-hidden">
                            <div className="relative z-10 flex justify-between items-center mb-4">
                                <h2 className="text-[1.1vw] font-semibold tracking-wide">Total Product Sales</h2>
                                <BsThreeDots className="text-[1.2vw] opacity-80 cursor-pointer hover:opacity-100 transition" />
                            </div>
                            <div className="relative z-10 text-[2.8vw] font-bold">
                                21.4560K
                            </div>
                            <div className="relative z-10 text-[.9vw] mt-1 text-white/80 font-medium">
                                +12% from last month
                            </div>
                            <div className="relative z-10 mt-6 flex items-end justify-between w-full h-[9vw] bg-white/20 backdrop-blur-sm rounded-[1vw] px-4 py-2">
                                {[
                                    "h-[45%]",
                                    "h-[68%]",
                                    "h-[30%]",
                                    "h-[55%]",
                                    "h-[85%]",
                                    "h-[65%]",
                                ].map((height, i) => (
                                    <div
                                        key={i}
                                        className={`w-[2.3vw] ${height} rounded-t-lg transition-all duration-500 bg-gradient-to-t from-white/40 to-white`}
                                    ></div>
                                ))}
                            </div>

                        </div>

                        <div className="overflow-hidden w-[60%] relative h-full bg-gradient-to-r rounded-[1.5vw] py-6 px-8 bg-white/70">
                            <div className="top flex justify-between items-center text-[1vw] font-semibold">
                                <div>Pending Messages</div> <BsThreeDots></BsThreeDots>
                            </div>
                            <div className="text-[2.5vw] font-semibold mt-[1vw]">
                                25.03K
                            </div>
                            <div className="h-fit w-full flex flex-col gap-1 py-6">
                                <div className='text-[1vw] flex items-center gap-1'><div className="h-[.8vw] w-[.8vw] rounded-full bg-green-400"></div> 85% Positive Response</div>
                                <div className='text-[1vw] flex items-center gap-1'><div className="h-[.8vw] w-[.8vw] rounded-full bg-red-400"></div> 15% Negative Response</div>
                            </div>
                            <div className="circle h-[35vh] w-[35vh] rounded-full bg-red-500 absolute right-[-20%]"></div>
                        </div>
                    </div>
                    <div className="div2 h-[50%] w-full pt-9 px-2">
                        <div className="flex items-center text-[1vw] font-semibold mb-4">
                            <div className='border-b-3 py-2'>Product Activity</div>
                        </div>
                        <div className="bottom h-[80%] w-full pr-3 flex justify-between flex-col">
                            {items.map((item, index) => (
                                <div key={index} className="item flex justify-between items-center text-[1vw] mb-2">
                                    <div className="left flex items-center gap-4">
                                        <div className="h-[2.5vw] w-[2.5vw] bg-gray-300 rounded-lg"></div>
                                        <div className="name font-semibold">{item.name}</div>
                                    </div>
                                    <div className="right flex items-center gap-8">
                                        <div className="chart w-[20vw] h-[1vw] bg-gray-200 rounded-full overflow-hidden">
                                            <div
                                                className="fill h-full bg-green-500 transition-all duration-700"
                                                style={{ width: `${item.progress}%` }}
                                            ></div>
                                        </div>
                                        <div className="percentage font-semibold">{item.progress}%</div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>
                </div>
                <div className="div1 h-full w-[35%] flex flex-col px-8 py-4 gap-6">
                    <div className='h-[18%] w-full bg-white/70 p-3 rounded-4xl flex items-center justify-between'>
                      <div className="h-full w-[6vw] bg-red-500/40 rounded-3xl grid place-items-center">
                       <div className="font-bold text-[1.4vw] flex-col gap-1 items-center">
                        3.K
                        <LiaCommentSolid className='text-[1.8vw]'></LiaCommentSolid>
                        </div>
                      </div>
                      <div className="w-[75%] h-full flex flex-col justify-center gap-2 px-2 pr-10">
                        <div className="text-[1vw] font-semibold">Comments</div>
                        <div className="line w-[100%] h-[.8vw] bg-gradient-to-r from-purple-500 to-red-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="h-[65%] w-full bg-white/70 rounded-4xl flex flex-col justify-between p-3 py-7 px-8">
                        <div className="text-[1vw] font-semibold mb-4 w-full flex items-center justify-between">Sales Overview <BsThreeDots className='text-[1.3vw]'></BsThreeDots></div>
                        <div className='h-[65%] w-full flex items-end justify-between border-b-2 border-black/20 py-4'>
                            {[
                                "h-[30%]",
                                "h-[55%]",
                                "h-[40%]",
                                "h-[70%]",
                                "h-[50%]",
                                "h-[80%]",
                                "h-[60%]",
                                "h-[69%]",
                                "h-[20%]",
                                "h-[89%]",
                            ].map((height, i) => (
                                <div
                                    key={i}
                                    className={`w-[1.1vw] ${height} rounded-lg transition-all duration-500 bg-[#c2c2c2] shadow-lg`}
                                ></div>
                            ))}
                        </div>
                        <div className="h-[25%] w-full mt-3 flex items-center pr-4 justify-between">
                            <div className='flex gap-3 items-center'>
                                <div className="circle h-[2.5vw] grid place-items-center w-[2.5vw] rounded-full bg-red-400/60 text-[1.2vw] ">
                                <FaRegClipboard></FaRegClipboard>
                                </div>
                                <div className="text-[1vw] font-semibold flex flex-col">
                                    <div>Total Orders</div>
                                    <div className='text-[1vw] font-meduim'>1.245K</div>
                                </div>
                            </div>
                            <div className="text-[1.2vw]">MON - SAT</div>
                        </div>
                    </div>
                <div className='h-[18%] w-full bg-white/70 p-3 rounded-4xl flex items-center justify-between'>
                      <div className="h-full w-[6vw] bg-red-500/40 rounded-3xl grid place-items-center">
                       <div className="font-bold text-[1.4vw] flex-col gap-1 items-center">
                        10.K
                        <AiFillLike className='text-[1.8vw]'></AiFillLike>
                        </div>
                      </div>
                      <div className="w-[75%] h-full flex flex-col justify-center gap-2 px-2 pr-10">
                        <div className="text-[1vw] font-semibold">Likes</div>
                        <div className="line w-[100%] h-[.8vw] bg-gradient-to-r from-purple-500 to-red-500 rounded-full"></div>
                      </div>
                      </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard