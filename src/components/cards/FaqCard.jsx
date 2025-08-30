import React from 'react'

const FaqCard = ({icon, altText, title, info}) => {
  return (
    <div className='font-k2d font-medium space-y-[5px] shadow-[2px_2px_10px_5px_hsla(0,_0%,_0%,_0.1)] pt-5 pl-5  h-[180px] rounded-[15px] bg-white'>
        <img src={icon} alt={altText}  loading='lazy'/>
        <h3 className=' text-primary-300 lg:text-xl xl:text-2xl'>{title}</h3>
        <p className='text-sm lg:text-xs xl:text-base'>{info}</p>
    </div>
  )
}

export default FaqCard