import React, { useState, useRef, useEffect } from 'react';
import Thumbnail from '../../assets/images/video.png';
import { LuPlayCircle } from "react-icons/lu";

const VideoModal = ({ onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const [isVideoVisible, setIsVideoVisible] = useState(false); // Track visibility

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVideoVisible(true);  // Video is in the viewport, make it visible
          if (isPlaying) {
            videoRef.current.play();  // Play the video if it was already playing
          }
        } else {
          setIsVideoVisible(false);  // Video is out of view, pause it
          if (videoRef.current) {
            videoRef.current.pause();  // Pause the video when not visible
          }
        }
      },
      { threshold: 0.5 } // 50% of the video should be in view for actions
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, [isPlaying]);

  const handlePlay = () => {
    setIsPlaying(true);
    if (isVideoVisible && videoRef.current) {
      videoRef.current.play();  // Only play the video if it's visible
    }
  };

  return (
    <div className='w-[85%] mx-auto md:mt-0 pt-24'>
      <div className="border-[3.5px] border-blue-100 rounded-[19px] bg-grey-grey relative h-[350px] md:h-[520px] lg:h-[650px] overflow-hidden w-full flex justify-center items-center">
        <div className="h-full w-full">
          {isPlaying ? (
            <video
              ref={videoRef}
              src="https://res.cloudinary.com/djkrhjgjd/video/upload/v1727223482/10mg_Explainer_Video_Compress_jmuzcc.mp4"
              className="h-full w-full object-cover"
              controls
              loop
              onPlay={() => setIsPlaying(true)}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <img src={Thumbnail} alt="Video Thumbnail" className="h-full w-full" loading="lazy" />
          )}
        </div>
        {!isPlaying && (
          <div className="absolute flex items-center font-k2d text-2xl md:text-6xl lg:text-[100px] xl:text-[128px] gap-6 lg:gap-10">
            <h1>PLAY</h1>
            <LuPlayCircle className="text-2xl md:text-6xl lg:text-[100px] xl:text-[128px] cursor-pointer" onClick={handlePlay} />
            <h1>VIDEO</h1>
          </div>
        )}
        {/* Close button */}
        <button
          onClick={() => { onClose(); setIsPlaying(false); }} 
          className="absolute top-4 right-4 bg-white text-primary-300 font-medium rounded-full px-4 py-1"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default VideoModal;
