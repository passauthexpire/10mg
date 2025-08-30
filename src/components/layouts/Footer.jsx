import React, { useState } from "react";
import shape from "../../assets/images/Shape.png";
import logo from "../../assets/icons/10mg_logo.png";
import { Link } from "react-router-dom";
import FooterLocation from "./FooterLocation";
import SocialLinks from "../helpers/SocialLinks";
import { useTranslation } from "react-i18next";


const Footer = () => {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const { t } = useTranslation();  

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    // Proceed with form submission logic here
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!email) {
      // newErrors.email = "Enter your email address";
    } else {
      const emailRegex = /\S+@\S+\.\S+/;
      if (!emailRegex.test(email)) {
        newErrors.email = "Invalid email address";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (
    <div className="lg:mt-16">
      <div className="overflow-hidden w-full bg-white md:h-[620px]">
        <div className="w-full">
          <div className="flex justify-center">
            <img src={shape} alt="footerBgImage" className="xl:w-full" />
          </div>
          <div className="xl:flex xl:justify-center flex justify-center">
            <div className="bg-white border xl:mt-[-6rem] mt-[-1rem] md:mt-[-3rem] xl:flex xl:justify-center xl:items-center flex justify-center items-center xl:h-[212px] h-[200px] xl:w-[1100px] w-[95%] shadow-lg rounded-xl">
              <div className="xl:flex xl:w-[805px] xl:justify-between md:flex md:justify-between md:w-[650px] md:items-center gap-6">
                <div className="xl:flex xl:items-center flex justify-center">
                  <p className="text-[#0A142F] text-[24px] font-semibold">
                    {t("footer.form.heading")}
                  </p>
                </div>
                <form onSubmit={handleSubmit} className="flex gap-[6px]">
                  <div className="flex flex-col">
                    {/* <label className="font-medium font-inter">Email</label> */}
                    <input
                      type="email"
                      value={email}
                      placeholder={t("footer.form.placeholder")}
                      className="xl:w-[276px] h-[40px] border border-slate-300 focus:border-primary-300  rounded-3xl p-2 text-[16px] font-inter placeholder:pl-2"
                      onChange={handleEmailChange}
                      style={{ outline: "none", boxShadow: "none" }}
                    />
                    {errors.email && (
                      <p className="text-[#64748B] font-inter">
                        {errors.email}
                      </p>
                    )}
                    <p className="hidden text-[#64748B] font-inter text-[14px]">
                    {t("footer.form.error")}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <Link
                      to="mailto:info@10mg.co.uk"
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#0F172A] text-white hover:text-primary-300 hover:bg-white border hover:border-primary-300 w-[100px] h-[40px] flex justify-center text-center items-center text-[14px] rounded-full"
                    >
                      {t("footer.form.subscribe")}
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="xl:flex xl:justify-center mt-[3rem]">
            <div className="xl:flex xl:flex-col xl:justify-between flex flex-col gap-2 xl:h-[140.53px] xl:w-[1100px] md:p-4 bg-white">
              <div className="xl:flex xl:justify-between md:flex md:justify-between md:items-center md:h-[35px]">
                <div className=" xl:justify-between flex gap-3 justify-evenly xl:w-[484px] xl:h-[28.04px] ">
                  <Link to="/about">
                    <p className="text-sm md:text-lg lg:text-[20px] font-inter text-[#0A142F]">
                    {t("footer.links.about")}
                    </p>
                  </Link>

                  <Link to="/careers">
                    <p className="text-sm md:text-lg lg:text-[20px] font-inter text-[#0A142F]">
                    {t("footer.links.careers")}
                    </p>
                  </Link>

                  <Link to="https://medium.com/@10mgpharm">
                    <p className="text-sm md:text-lg lg:text-[20px] font-inter text-[#0A142F]">
                    {t("footer.links.blog")}
                    </p>
                  </Link>
                </div>
                <SocialLinks />
              </div>

              {/* Location */}
              <FooterLocation />

              <div className="p-4 xl:p-0 md:p-0">
                <p className="border bg-slate-300"></p>
              </div>
              <div className="items-center md:flex md:justify-between py-2">
                <div className="h-[20px] text-[14px] font-inter flex justify-center">
                  <p>{t("footer.copyright")}</p>
                </div>
                <Link to="/" className="flex justify-center m-3 xl:m-0">
                  <img src={logo} alt="" className="h-[35px] w-[88px]" />
                </Link>
                <div className="xl:justify-between lg:w-[350px] xl:h-[20px] flex justify-center gap-4">
                  <Link to="">
                    <p className="text-[14px] text-[#0A142F] font-inter">
                    {t("footer.links.terms")}
                    </p>
                  </Link>

                  <Link to="">
                    <p className="text-[14px] text-[#0A142F] font-inter">
                    {t("footer.links.privacy")}
                    </p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
