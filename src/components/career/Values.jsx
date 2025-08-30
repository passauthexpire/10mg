import React from 'react'
import employee from "../../assets/images/employee.png"
import integrity from "../../assets/images/integrity.png"
import community from "../../assets/images/community.png"

const Values = () => {
    return (
        <div className='pt-[6rem] px-2 lg:px-0 md:px-4'>
            <div className="min-h-[667px] flex flex-col items-center justify-center">
                <div className="flex flex-col justify-center items-center gap-10 lg:gap-[60px]">
                        <div className="flex justify-center">
                            <p className='bg-[#E7E1E1] text-[#4D4D4D] h-[46px] max-w-[189px] lg:w-[189px] px-2 flex justify-center items-center rounded-full text-[30px] font-k2d font-semibold'>Our Values</p>
                        </div>
                        <div className="lg:w-[1224px] lg:h-[441px] flex flex-col lg:flex-row justify-between">
                            <div className="lg:max-w-[315px]">
                                <div className="flex justify-center">
                                <img src={employee} alt="" className='max-w-[247px] max-h-[261px]' loading='lazy'/>
                                </div>
                                <h1 className='font-k2d font-semibold text-[30px] text-[#02325A] text-center'>Employee Well-being</h1>
                                <p className='font-inter text-[20px] text-[#02325A] text-center'>Priotize the well-being of employees with benefits and a healthy work-life balance.</p>
                            </div>
                            <div className="lg:max-w-[315px]">
                                <div className="flex justify-center">

                                <img src={integrity} alt="" className='max-w-[247px] max-h-[261px]' loading='lazy' />
                                </div>
                                <h1 className='font-k2d font-semibold text-[30px] text-[#02325A] text-center'>Integrity</h1>
                                <p className='font-inter text-[20px] text-[#02325A] text-center'>Our users trust our AI credit scoring tools to deliver precise and reliable results, exactly as promised.</p>
                            </div>
                            <div className="lg:max-w-[315px]">
                                <div className="flex justify-center">
                                <img src={community} alt="" className='max-w-[247px] object-cover lg:max-h-[261px]' loading='lazy' />
                                </div>
                                <h1 className='font-k2d font-semibold text-[30px] text-[#02325A] text-center'>Community Impact</h1>
                                <p className='font-inter text-[20px] text-[#02325A] text-center'>Empasize our dedication to creating a meaningful and positive impact on undeserved communities.</p>
                            </div>
                        </div>
                </div>
            </div>
        </div>
    )
}

export default Values