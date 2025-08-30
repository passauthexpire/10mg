import React from 'react';
import PeksCard from '../cards/peksCard'; 
import { PeksDb } from '@/db/index';

const Peks = () => {
  return (
    <div className='bg-[#E5E5EA] mx-auto lg:w-[1200px] lg:h-[944px] h-auto border-[15px] pt-12 px-4 lg:px-14 pl-0 pr-6 '>
      <div className='text-center justify-center'>
        <div className='bg-white border rounded-full inline-block p-2 mb-4'>
          <h2 className='text-[#3D86C3] font-k2d text-[24px] lg:text-[30px]'>Peks and Benefits</h2>
        </div>
        <div className='w-full lg:w-[600px] mx-auto'>
          <h2 className='text-[#02325A] font-k2d text-[24px] lg:text-[30px] text-center'>You'll love working here</h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8 p-0">
          {PeksDb.map((peks) => (
            <div className="h-auto lg:h-[308px]" key={peks.id}>
              <PeksCard
                imageSrc={peks.imageSrc}
                altText={peks.altText}
                title={peks.title}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Peks;
