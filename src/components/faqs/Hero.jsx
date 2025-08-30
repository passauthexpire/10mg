import React from 'react'
import FaqImg from '../../assets/images/faqImg.png'
import Search from '../../assets/icons/Search.png'
import { useTranslation } from 'react-i18next'; // Import useTranslation for translations
const Hero = () => {
    const { t } = useTranslation('faq'); // Specify the 'faq' namespace as used in the i18n.js file 
    return (
    <div className='w-[85%] max-w-[1085px] mx-auto py-5 md:mt-0 pt-24'>
        <div className="flex flex-col lg:flex-row justify-between items-center ">
            <div className="space-y-6 flex flex-col justify-center items-center lg:items-start">
                <h3 className='w-[109px] h-[46px] text-green-100 text-3xl py-1 text-center border rounded-full font-k2d font-semibold '>FAQs</h3>
                <p className='text-xl md:text-2xl w-[332px] md:w-[522px] lg:w-[422px] font-k2d font-semibold text-primary-300 text-center lg:text-start'>{t('faq.hero.title')}</p>
                <div className='w-full bg-grey-500 rounded-full flex gap-2 md:gap-4 pl-5 py-[5px] items-center'>
                    <span><img src={Search} alt="" loading='lazy' /></span>
                    <input type="text" placeholder={t("faq.hero.search")} className='w-full bg-grey-500 rounded-e-full font-inter text-grey-700 outline-none'/>
                </div>
            </div>
            <div className="pt-6 lg:pl-6 lg:pb-2.5 lg:pr-1">
                <img src={FaqImg} alt="" loading='lazy'/>
            </div>
        </div>
    </div>
  )
}

export default Hero