import React from 'react'
import loader from '../../assets/images/loader.gif'

const CustomLoader = () => {
  return (
    <>
        <div className="w-full h-[80vh] flex justify-center items-center">
          <div className="w-20 h-20">
          <img src={loader} alt="w-full h-full" loading='lazy'/>
          </div>
        </div>
    </>
  )
}

export default CustomLoader