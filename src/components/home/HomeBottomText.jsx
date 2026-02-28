import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font500] flex items-center justify-center gap-4'>
      <div className='border-3 h-30 hover:border-[#D3FD50] hover:text-[#D3FD50] flex items-center px-8 border-white rounded-full uppercase'>
        <Link className='text-[5vw] mt-2' to="/project">Projects</Link>
      </div>
      <div className='border-3 h-30 hover:border-[#D3FD50] hover:text-[#D3FD50] flex items-center px-8 border-white rounded-full uppercase'>
        <Link className='text-[5vw] mt-2' to="/agence">Agence</Link>
      </div>
    </div>
  )
}

export default HomeBottomText