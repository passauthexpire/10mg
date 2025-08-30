import React, { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { careerDb } from "@/db/careerDb";
import ContactwithMap from "../home/Map";
import logo from '@/assets/icons/10mg_logo.png'
const JobDetails = () => {
  const { jobId } = useParams();
  const job = careerDb.find((job) => job._id === parseInt(jobId));

  const [activeSection, setActiveSection] = useState("");

  const sectionsRefs = {
    overview: useRef(null),
    responsibilities: useRef(null),
    qualifications: useRef(null),
    objectives: useRef(null),
    remuneration: useRef(null),
    whyJoin: useRef(null),
    toApply: useRef(null),
  };

  // Scroll event listener to handle active state based on the visible section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Adjust for header/offset

      Object.keys(sectionsRefs).forEach((section) => {
        const ref = sectionsRefs[section].current;
        if (
          ref &&
          ref.offsetTop <= scrollPosition &&
          ref.offsetTop + ref.clientHeight > scrollPosition
        ) {
          setActiveSection(section);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!job) {
    return <p className="min-h-screen text-center place-content-center text-3xl text-primary-200 font-bold">Job not found</p>;
  }

  return (
    <div className="w-full flex justify-center items-center flex-col pt-[6%] ">
      <div className="w-full max-w-[1200px] px-4 py-2">
      <Link
        to="/careers"
        className="hover:underline text-[#4D4D4D] font-inter text-xl w-full text-left"
      >
        Back to listings
      </Link>
      </div>
      <div className="w-full max-w-[1200px] flex flex-col lg:flex-row">
        {/* Sidebar - hidden on mobile, visible on large screens */}
        <div className="lg:w-1/4 w-full lg:sticky lg:top-0 bg-white overflow-hidden hidden lg:block">
          <div className="px-4 font-k2d">
            <ul className=" ">
              <li
                className={
                  activeSection === ""
                    ? "text-primary-300  font-k2d text-2xl font-bold"
                    : "font-inter text-xl font-normal text-[#416583]"
                }
              >
                <a href="">JOB DESCRIPTION</a>
              </li>
              <li
                className={
                  activeSection === "overview"
                    ? "text-primary-300 uppercase  font-k2d text-2xl font-bold"
                    : "font-inter text-xl font-normal text-[#416583]"
                }
              >
                <a href="#overview">Overview</a>
              </li>
              <li
                className={
                  activeSection === "responsibilities"
                    ? "text-primary-300 uppercase  font-k2d text-2xl font-bold"
                    : "font-inter text-xl font-normal text-[#416583]"
                }
              >
                <a href="#responsibilities">Responsibilities</a>
              </li>
              <li
                className={
                  activeSection === "qualifications"
                    ? "text-primary-300 uppercase  font-k2d text-2xl font-bold"
                    : "font-inter text-xl font-normal text-[#416583]"
                }
              >
                <a href="#qualifications">Qualifications</a>
              </li>
              <li
                className={
                  activeSection === "objectives"
                    ? "text-primary-300 uppercase  font-k2d text-2xl font-bold"
                    : "font-inter text-xl font-normal text-[#416583]"
                }
              >
                <a href="#objectives">Benefits</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Job Details Section */}
        <div className="lg:w-3/4 w-full px-4 overflow-hidden text-primary-300 font-inter">
          <section id="overview" ref={sectionsRefs.overview}>
            <p className="text-xl">
              <strong className="text-2xl font-k2d">Job Title:</strong>{" "}
              {job.title}
            </p>
            <p className="text-xl">
              <strong className="text-2xl font-k2d">Location:</strong>{" "}
              {job.location}
            </p>
            <p className="text-xl">
              <strong className="text-2xl font-k2d">Employment Type:</strong>{" "}
              {job.employmentType}
            </p>
            <h2 className="text-2xl font-semibold mt-4 font-k2d">
              About 10mg Health:
            </h2>
            <p className="text-xl">{job.about}</p>
          </section>

          <section
            id="responsibilities"
            ref={sectionsRefs.responsibilities}
            className="mt-8"
          >
            <h2 className="text-2xl font-semibold mt-4 font-k2d">
              Job Description and Key Responsibilities:
            </h2>
            <p className="text-xl ">{job.description}</p>
          </section>
          <section
            id="responsibilities"
            ref={sectionsRefs.responsibilities}
            className="mt-8"
          >
            <h2 className="text-2xl font-semibold mt-4 font-k2d">
              Responsibilities include:
            </h2>
            <ul className="list-disc ml-6">
              {Object.values(job.responsibilities).map((item, index) => (
                <li className="text-xl" key={index}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section
            id="qualifications"
            ref={sectionsRefs.qualifications}
            className="mt-8"
          >
            <h2 className="text-2xl font-semibold mt-4 font-k2d">
              Key Qualifications
            </h2>
            <ul className="list-disc ml-6">
              {Object.values(job.qualifications).map((item, index) => (
                <li className="text-xl" key={index}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section
            id="objectives"
            ref={sectionsRefs.objectives}
            className="mt-8"
          >
            <h2 className="text-2xl font-semibold mt-4 font-k2d">
              Objectives and Impact:
            </h2>
            <ul className="list-disc ml-6">
              {Object.values(job.objectives).map((item, index) => (
                <li className="text-xl" key={index}>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section
            id="remuneration"
            ref={sectionsRefs.remuneration}
            className="mt-8"
          >
            <h2 className="text-2xl font-semibold mt-4 font-k2d">
              Remuneration:
            </h2>
            <p className="text-xl">{job.remuneration}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-semibold mt-4 font-k2d">
              Why Join? 10mg Health
            </h2>
            <p className="text-xl">{job.whyJoin}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-semibold mt-4 font-k2d">To Apply</h2>
            <p className="text-xl">{job.toApply}</p>
          </section>
        </div>
      </div>
      <div className="py-20 max-w-[900px] text-center grid gap-5 md:gap-9 px-2">
          <h2 className="text-2xl sm:text-3xl font-semibold text-primary-300 font-k2d">Don’t See a Role for You?</h2>
          <p className="text-left text-[#02325A] text-base sm:text-xl font-inter">We’re always eager to meet new talent. If you’re inspired by our mission but don’t see a specific role listed, reach out to us at info@10mg.ai. We’d love to hear how you can contribute.  </p>
          <div className="w-full hidden lg:flex justify-end">
          <img src={logo} alt='logo' />
          </div>
      </div>
      <ContactwithMap />
    </div>
  );
};

export default JobDetails;
