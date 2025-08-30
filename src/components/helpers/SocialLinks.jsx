import React from "react";
import linkedIn from "../../assets/icons/linkedin.png";
import ig from "../../assets/icons/instagram.png";
import twitter from "../../assets/icons/x.png";
import whatsapp from "../../assets/icons/blackwhatsapp.png";
import { Link } from "react-router-dom";

const SocialLinks = () => {
  return (
    <div className="xl:w-[183px] h-[24.03px] xl:flex xl:justify-between xl:items-center mt-3 xl:mt-0 md:mt-0 flex justify-center gap-4">
      <Link to="https://www.linkedin.com/company/10mgpharma" target="_blank">
        <img src={linkedIn} alt="" className="w-[24px] h-[24px]" />
      </Link>
      <Link
        to="https://www.instagram.com/10mgpharma?igsh=ZGUzMzM3NWJiOQ=="
        target="_blank"
      >
        <img src={ig} alt="" className="w-[24px] h-[24px]" />
      </Link>
      <Link
        to="https://x.com/10mgPharma?t=1r_Hgg5lo05WxVP1G-GjVA&s=08"
        target="_blank"
      >
        <img src={twitter} alt="" className="w-[24px] h-[24px]" />
      </Link>
      <Link to="https://wa.link/ze1x8b" target="_blank">
        <img src={whatsapp} alt="" className="w-[24px] h-[24px]" />
      </Link>
    </div>
  );
};

export default SocialLinks;
