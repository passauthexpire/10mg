import image from "../../assets/images/lender.png";
import image2 from "../../assets/images/Vendor.png";
import icon from "../../assets/icons/Subtract.png";

const SuperCharge = () => {
  const growths = [
    {
      title: "For Lenders",
      img: image,
      des: "We support you with our end-to-end lending infrastructure.",
      txt1: "AI-driven credit scoring technology, with actionable credit scores",
      txt2: "Digital verification system to support identity checks",
      txt3: "Credit collection template to scale your growth",
    },
    {
      title: "For Health Tech Vendors",
      img: image2,
      des: "We help you unlock revamp the quality of service you render to your customers.",
      txt1: "Maximize BNPL impact with our credit score solutions and avoid raising additional funds.",
      txt2: "Boost your earnings from Buy Now Pay Later by partnering with a third party lender.",
      txt3: "Gain valuable insights into your customers' behavior and minimize the risk of default.",
    },
  ];

  return (
    <div className="container mx-auto max-w-[1200px] min-h-[785px] bg-grey-500 rounded-2xl  p-1 sm:p-4 flex flex-col items-center justify-evenly gap-4 py-5 md:py-0">
      <p className="py-1 px-2 md:px-5 rounded-full font-k2d font-semibold text-sm sm:text-xl md:text-2xl lg:text-3xl bg-white text-black-grey ">
        Supercharge your business growth
      </p>
      <div className="min-h-[584px] flex flex-col md:flex-row w-full justify-center gap-5">
        {growths.map((g, i) => (
          <div
            className="bg-off-white rounded-md min-h-full w-full lg:w-[518px] max-w-[518px] p-4 flex flex-col gap-5 relative"
            key={i}
          >
            <img src={g.img} alt="name" loading='lazy' />
            <div className="w-full font-inter grid gap-2">
              <h3
                className={`${
                  i % 2 === 0 ? "text-[#E24F43]" : "text-[#08743B]"
                } font-semibold text-xl lg:text-2xl font-k2d`}
              >
                {g.title}
              </h3>
              <p className="text-base font-semibold text-black font-inter leading-5">
                {g.des}
              </p>
              <ul className="flex flex-col gap-1  mb-8 md:mb-10 lg:mb-8 xl:mb-4">
                <li className="flex items-start leading-5 gap-2 text-base">
                  <img src={icon} alt="icon" className="mt-1" loading='lazy' />
                  {g.txt1}
                </li>
                <li className="flex items-start leading-5 gap-2 text-base">
                  <img src={icon} alt="icon" className="mt-1" loading='lazy' />
                  {g.txt2}
                </li>
                <li className="flex items-start leading-5 gap-2 text-base ">
                  <img src={icon} alt="icon" className="mt-1" loading='lazy' />
                  {g.txt3}
                </li>
              </ul>
                <button className="text-[#C3E3FD] bg-primary-300 h-[40px] w-[138px] rounded-full hover:bg-primary-100 transition-all duration-200 absolute bottom-3 right-2">
                  Sign Up
                </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuperCharge;
