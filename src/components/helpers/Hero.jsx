import React, { useState } from 'react';
import HeroBanner from '../home/hero';
import VideoModal from '../home/VideoModal';

const Hero = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const handleOpenVideoModal = () => {
    setIsVideoModalOpen(true);
  };

  const handleCloseVideoModal = () => {
    setIsVideoModalOpen(false);
  };

  return (
    <div className='w-full'>
      {/* Conditionally render HeroBanner or VideoModal */}
      <div
        className={`${
          isVideoModalOpen ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'
        } transition-all duration-500 ease-in-out`}>
        <HeroBanner openModal={handleOpenVideoModal} />
      </div>

      <div
        className={`absolute inset-0 ${
          isVideoModalOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
        } transition-all duration-500 ease-in-out`}>
        <VideoModal onClose={handleCloseVideoModal} />
      </div>
    </div>
  );
};

export default Hero;