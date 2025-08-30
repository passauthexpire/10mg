import React, { useEffect, useRef, useState } from 'react';
import image1 from '../../assets/images/draper icon.png';
import image2 from '../../assets/images/intel icon.png';
import image3 from '../../assets/images/aston icon.png';
import image4 from '../../assets/images/sheffield2.png';
import image5 from '../../assets/images/bseen icon.png';
import image6 from '../../assets/images/microsoft icon.png';
import image7 from '../../assets/images/afritech.png';
import { useTranslation } from 'react-i18next';

const Icons = () => {
  const [isInView, setIsInView] = useState(Array(7).fill(false)); 
  const refs = useRef([]); 
  const { t } = useTranslation()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = entry.target.getAttribute('data-index');
          if (entry.isIntersecting) {
            setIsInView((prev) => {
              const updatedInView = [...prev];
              updatedInView[index] = true;
              return updatedInView;
            });
          } else {
            setIsInView((prev) => {
              const updatedInView = [...prev];
              updatedInView[index] = false; 
              return updatedInView;
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    refs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      if (refs.current) {
        refs.current.forEach((ref) => {
          if (ref) observer.unobserve(ref); 
        });
      }
    };
  }, []);

  const images = [
    // { id: 0, src: image1, alt: "Draper Icon" },
    // { id: 1, src: image2, alt: "Intel Icon" },
    { id: 3, src: image3, alt: "Aston Icon" },
    { id: 5, src: image6, alt: "Microsoft Icon" },
    { id: 4, src: image5, alt: "BSEEN Icon" },
    { id: 6, src: image7, alt: "Afritech Icon" },
    { id: 2, src: image4, alt: "Sheffield Icon" },

  ];

  return (
    <div className="bg-off-white w-full mb-6 px-2 md:px-14 py-14 grid lg:grid-cols-5 md:grid-cols-3 grid-col-2 gap-10">
      {/* Text Section */}
      <div className="col-span-2 md:col-span-3 lg:col-span-2 flex items-center justify-center lg:justify-start text-semibold">
        <h3 className="text-primary-300 text-center lg:text-start font-k2d font-semibold text-sm sm:text-xl md:text-2xl px-4 lg:px-0 lg:mx-16 2xl:mx-28 ">
          {t("icons.heading")}
        </h3>
      </div>

      {/* Icons images */}
      <div className="col-span-2 md:col-span-3 grid grid-cols-2  md:grid-cols-3 gap-4 md:gap-8">
        {images.map((image, index) => (
          <div
            key={image.id}
            ref={(el) => (refs.current[index] = el)}
            data-index={index}
            className={`md:w-[200px] bg-[#f3f3f3] md:h-[100px] 2xl:w-[250px] 2xl:h-[130px] p-2 rounded-2xl border border-primary-300 ${isInView[index] ? 'fade-in' : 'opacity-0'}`}
            style={{ transition: 'opacity 0.5s ease-in-out' }}
          >
            <img src={image.src} alt={image.alt} className="w-full h-full object-cover" loading='lazy' />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Icons;
