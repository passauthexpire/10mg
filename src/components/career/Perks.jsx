import { perk } from "@/db/careerDb";

const Perks = () => {
  return (
    <div className="flex justify-center ">
      <div className="w-full max-w-[1200px] bg-[#E5E5EA] px-4 flex justify-center items-center py-10 lg:py-20 rounded-xl">
        <div className="flex flex-col gap-10 lg:gap-[50px]">
          {/* Title */}
          <div className="flex justify-center flex-col items-center gap-3">
            <p className=" w-auto bg-white px-6 text-center rounded-full font-k2d font-semibold text-[30px] text-[#3D86C3]">
              Perks and benefits
            </p>
            <p className="text-center font-k2d font-semibold text-2xl lg:text-3xl text-[#02325A]">
              You'll love working here
            </p>
          </div>

          {/* Cards Section */}
          <div className="flex flex-wrap justify-center items-center gap-6 flex-col md:flex-row lg:flex-row">
            {perk.map((p, i) => (
              <div
                className="flex flex-col gap-[5px] p-5 bg-white rounded-xl shadow-customG w-full md:max-w-[353px] lg:max-w-[373px] md:min-h-[308px]"
                key={i}
              >
                <img
                  src={p.image}
                  alt="Remote First"
                  className="w-[50px] h-[50px]"
                  loading='lazy'
                />
                <p className="text-[20px] lg:text-[24px] font-medium text-[#02325A]">
                  {p.title}
                </p>
                <p className="text-[14px] lg:text-[16px] font-medium text-[#101010] font-k2d">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perks;
