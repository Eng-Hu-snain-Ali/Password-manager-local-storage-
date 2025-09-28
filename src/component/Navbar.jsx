import React from 'react'

const Navbar = () => {
  return (
    <div className='navbar flex justify-between text-2xl font-bold bg-gray-900 text-green-600 p-[30px]'>
        <div className="left-content cursor-pointer  hover:scale-110 "><span className='text-white' >&lt;</span>Pass<span className='text-white ' >Wo/&gt;</span></div>
        <div className="right_content cursor-pointer hover:scale-110"> Home</div>
      
    </div>
  )
}

export default Navbar
