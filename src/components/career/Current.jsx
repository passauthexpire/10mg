import React from 'react';
import { useNavigate } from 'react-router-dom';
import fulltime from "../../assets/icons/fulltime.png";
import remotelocation from "../../assets/icons/remotelocation.png";
import { careerDb } from '@/db/careerDb';

const Current = () => {
  const navigate = useNavigate();

  const viewDetails = (jobId) => {
    navigate(`/careers/job/${jobId}`);
  };

  return (
    <div className='py-28 px-4 md:px-8'>
      <div className="w-full flex justify-center">
        <div className="flex flex-col items-center justify-center">
          <div className="flex flex-col justify-center items-center gap-6 md:gap-[40px]">
            {/* <div className="bg-white w-[80%] max-w-[277px] h-[46px] flex justify-center items-center rounded-full border border-primary-300"> */}
              <p className='px-6 text-center rounded-full font-k2d font-semibold text-[30px] text-green-100 border border-primary-300'>Current Openings</p>
            {/* </div> */}
            <p className='font-k2d font-semibold text-[24px] md:text-[30px] text-[#02325A] text-center'>We can't wait to see you!</p>
            <div className="w-full max-w-[1018px] flex justify-between items-center">
              <p className='font-k2d text-[18px] md:text-[24px] text-[#02325A] font-semibold'>Job Roles</p>
              <p className='font-k2d text-[16px] md:text-[20px] text-[#02325A] font-medium underline cursor-pointer'>View All</p>
            </div>
            <div className="w-full lg:w-[1024px] flex flex-col gap-5">
              {careerDb.map((job) => (
                <div key={job._id} className="bg-white p-4 md:p-6 flex flex-col gap-2 rounded-[15px] shadow-customG">
                  <div className="flex flex-col md:flex-row justify-between ">
                    <p className='font-k2d text-[20px] md:text-[28.71px] font-medium text-[#02325A]'>
                      {job.title}
                    </p>
                    <p className='mt-2 md:mt-0 md:w-[167px] h-[36px] text-[20px] md:text-[28.71px] text-black font-k2d font-medium lg:text-center '>
                      Product
                    </p>
                  </div>
                  <div className="w-full flex flex-col md:flex-row justify-between lg:items-center">
                    <div className="lg:w-11/12 flex flex-col items-start lg:flex-row flex-wrap lg:flex-nowrap lg:justify-between gap-4 md:gap-8 lg:items-center">
                      <span className='lg:w-3/12 flex  lg:items-center lg:justify-start gap-3 md:gap-[20px]'>
                        <img src={fulltime} alt="" className='h-[20px] md:h-[24px]' />
                        <p className='text-[16px] md:text-[24px] text-[#636D76] font-k2d font-medium'>{job.employmentType}</p>
                      </span>
                      <span className='lg:w-8/12 flex items-center gap-3 md:gap-[20px] w-auto'>
                        <img src={remotelocation} alt="" className='w-[20px] md:w-[24px]' />
                        <p className='text-[16px] md:text-[24px] w-full text-[#636D76] font-k2d font-medium'>
                          {job.location.length > 40 ? `${job.location.slice(0, 40)}...` : job.location}
                        </p>
                      </span>
                    </div>
                    {/* <div
                      className="bg-[#0053BA] mt-4 md:mt-0 w-full md:w-[167px] h-[40px] border border-[#C3E3FD] rounded-full flex justify-center items-center cursor-pointer"
                      onClick={() => viewDetails(job._id)}
                    >
                      <p className='text-[#F9F9F9] font-inter text-[14px] md:text-[16px]'>View more</p>
                    </div> */}
                    <p
                      className="bg-primary-100 hover:bg-white hover:border-primary-100  w-full md:w-[167px] h-[40px] mt-2 border border-[#C3E3FD] rounded-full flex justify-center items-center text-[#F9F9F9] hover:text-primary-300 font-inter text-[16px] cursor-pointer"
                      onClick={() => viewDetails(job._id)}
                    >
                      View more
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Current;
