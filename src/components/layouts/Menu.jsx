import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import useIsMobile from "@/components/helpers/ismobile";
import logo2 from "@/assets/images/icon 1.png";
import { NavOpenBtn, NavCloseBtn } from "@/components/helpers/togglebtn";
import LanguageSwitcher from "@/components/langConfig/LanguageSwitcher";
import { useTranslation } from 'react-i18next'; 

const Menu = () => {
  const { t } = useTranslation(); 
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(!isMobile);

  const dropdownRef = useRef(null);
  const toggleButtonRef = useRef(null);

  useEffect(() => {
    setIsOpen(!isMobile);
  }, [isMobile]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        !toggleButtonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className="w-full 2xl:container flex justify-center items-center bg-transparent h-20 fixed z-[999999]">
      <nav
        className={`relative w-[90%] lg:w-[86%] 2xl:w-[80%] flex justify-between items-center h-[60px] rounded-xl px-4 lg:px-2`}
        ref={toggleButtonRef}
      >
        {/* Background Layer for Blur */}
        <div className="absolute inset-0 bg-slate-100/30 backdrop-blur-lg rounded-xl shadow-md"></div>

        {/* Actual Content (Non-blurred) */}
        <div className="relative z-10 w-full flex justify-between items-center">
          <Link to="/">
            <img className="cursor-pointer" src={logo2} alt="Logo" />
          </Link>

          {/* Mobile Menu Button */}
          <div className="lg:hidden relative">
            <button
              className="text-primary-200 focus:outline-none"
              onClick={toggleMenu}
            >
              {isOpen ? <NavCloseBtn /> : <NavOpenBtn />}
            </button>
          </div>

          <div
            ref={dropdownRef}
            className={`${
              isMobile && isOpen
                ? "block absolute bg-primary-200 rounded-xl backdrop-blur-lg bg-opacity-90 top-[5.1rem] w-[75%] left-0 py-8 px-8 text-white"
                : "hidden"
            } text-primary-200 lg:flex flex-col lg:flex-row justify-between items-center w-full lg:w-[80%] transition-all duration-300 ease-in-out`}
          >
            <ul className="lg:w-[60%] lg:flex lg:items-center lg:space-x-6 space-y-4 lg:space-y-0">
              <li>
                <NavLink
                  onClick={toggleMenu}
                  to="/services"
                  className="text-ibm hover:text-primary-100 hover:font-ibm transition ease-out"
                >
                  {t('navLinks.services')}
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={toggleMenu}
                  to="/about"
                  className="text-ibm hover:text-primary-100 hover:font-ibm transition ease-out"
                >
                  {t('navLinks.about')}
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={toggleMenu}
                  to="/careers"
                  className="text-ibm hover:text-primary-100 hover:font-ibm transition ease-out"
                >
                  {t('navLinks.careers')}
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={toggleMenu}
                  to="https://medium.com/@10mgpharm"
                  className="text-ibm hover:text-primary-100 hover:font-ibm transition ease-out"
                  target="_blank"
                >
                  {t('navLinks.blog')}
                </NavLink>
              </li>
              <li>
                <NavLink
                  onClick={toggleMenu}
                  to="/faq"
                  className="text-ibm hover:text-primary-100 hover:font-ibm transition ease-out"
                >
                  {t('navLinks.faq')}
                </NavLink>
              </li>
            </ul>

            {isMobile && isOpen ? (
              <div className="w-full mt-4 flex flex-col">
                <Link
                  className="w-[120px] text-center text-sm px-6 py-[11px] bg-primary-100 hover:bg-primary-100/70 font-inter rounded-full hover:font-semibold text-white"
                  to="https://app.10mg.ai/signup"
                >
                  {t('signup')}
                </Link>
                <div className="pt-3">
                  <LanguageSwitcher />
                </div>
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4 mt-4 lg:mt-0">
                <LanguageSwitcher />
                <Link
                  className="bg-primary-100 hover:bg-primary-100/70 lg:w-[120px] text-center font-inter rounded-full hover:font-semibold px-6 py-[11px] text-white transition"
                  to="https://app.10mg.ai/signup"
                >
                  {t('signup')}
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Menu;
