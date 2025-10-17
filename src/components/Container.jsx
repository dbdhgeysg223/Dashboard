import React from 'react'

const Container = ({sidebar, dashboard}) => {
  return (
    <div className='h-[100vh] w-full bg-[#eee] flex justify-between'>
        {sidebar}
        {dashboard}
    </div>
  )
}

export default Container