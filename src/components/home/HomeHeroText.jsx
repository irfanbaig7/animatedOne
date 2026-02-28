import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <div className='font-[font300] pt-5 text-center'>
            <div className='text-[10vw] uppercase leading-[8.5vw] flex justify-center items-center ' >The spark for</div>
            <div className='text-[10vw] uppercase leading-[8.5vw] flex justify-center items-center' >all<div className='h-[8vw] w-[16vw] rounded-full overflow-hidden -mt-5'> <Video /> </div>things</div>
            <div className='text-[10vw] uppercase leading-[8.5vw] flex justify-center items-center ' >creative</div>
        </div>
    )
}

export default HomeHeroText