import React from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

const Notification = () => {
    const items = [
        {
            description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore porro rem ratione aliquam doloremque dicta.',
            name: 'Xyz'
        },
        {
            description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore porro rem ratione aliquam doloremque dicta.',
            name: 'Xyz'
        },
        {
            description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore porro rem ratione aliquam doloremque dicta.',
            name: 'Xyz'
        },
        {
            description: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore porro rem ratione aliquam doloremque dicta.',
            name: 'Xyz'
        },
    ]
    return (
        <>
            <div className="h-[100vh] w-full flex justify-between bg-[#eee]">
                <Sidebar />
                <div className="w-[95%] h-full flex flex-col">
                    <Navbar />
                    <div className="w-full h-full px-18 py-8 flex flex-col justify-between">
                        <div className="text-[2vw] font-bold">Notifications</div>
                        <div className="flex flex-col gap-4 w-full h-[90%]">
                            {items.map((items, index) => <div className='h-[15%] w-full bg-white/50 rounded-xl flex items-center justify-between px-8'><div className='text-[1.4vw] font-bold flex gap-3 items-center'><span className='font-medium text-[1vw]'>UserName:</span> {items.name}</div> <div className="text-[1vw] font-light text-black/80">{items.description}</div></div>)}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Notification