import React, { useState } from "react";
import { useTranslation } from 'react-i18next'; // Import useTranslation for translationsa
import { faqdata } from "@/db/index";

const Topics = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const { t } = useTranslation('faq'); // Specify the 'faq' namespace as used in the i18n.js file 

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  // const faqdata = [
  //   {
  //     question: t("faq.content.questions.ques1"),
  //     answer: t("faq.content.answers.ans1"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques2"),
  //     answer: t("faq.content.answers.ans2"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques3"),
  //     answer: t("faq.content.answers.ans3"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques4"),
  //     answer: t("faq.content.answers.ans4"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques5"),
  //     answer: t("faq.content.answers.ans5"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques6"),
  //     answer: t("faq.content.answers.ans6"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques7"),
  //     answer: t("faq.content.answers.ans7"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques8"),
  //     answer: t("faq.content.answers.ans8"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques9"),
  //     answer: t("faq.content.answers.ans9"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques10"),
  //     answer: t("faq.content.answers.ans10"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques11"),
  //     answer: t("faq.content.answers.ans11"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques12"),
  //     answer: t("faq.content.answers.ans12"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques13"),
  //     answer: t("faq.content.answers.ans13"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques14"),
  //     answer: t("faq.content.answers.ans14"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques15"),
  //     answer: t("faq.content.answers.ans15"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques16"),
  //     answer: t("faq.content.answers.ans16"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques17"),
  //     answer: t("faq.content.answers.ans17"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques18"),
  //     answer: t("faq.content.answers.ans18"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques19"),
  //     answer: t("faq.content.answers.ans19"),
  //   },
  //   {
  //     question: t("faq.content.questions.ques20"),
  //     answer: t("faq.content.answers.ans20"),
  //   },
  // ];

  return (
    <div className="w-[90%]  mx-auto bg-grey-500 rounded-[15px] max-w-[1200px] 2xl:max-w-auto">
      <div className="px-5 pb-[108px]">
        <div className="py-[50px] flex justify-center items-center">
          <h3 className="text-center text-primary-400 px-4 py-[5px] font-k2d font-semibold text-2xl md:text-3xl bg-white rounded-full min-w-[300px] md:min-w-[342px]">
          {t('faq.content.topic')}
          </h3>
        </div>
        {faqdata.map((item, index) => (
          <div key={index} className="mb-2">
            <button
              onClick={() => toggleAccordion(index)}
              className={`flex gap-4 w-full px-4 py-2 text-left items-center text-[#011627] font-semibold text-base sm:text-lg md:text-2xl rounded-md transition-all duration-200 font-k2d`}
            >
              <span
                className={`px-2 py-2 rounded-full ${
                  activeIndex === index ? " bg-[#5D5FEF]" : " bg-[#A5A6F6]"
                }`}
              ></span>
              {t(`${item.question}`)}
            </button>
            {activeIndex === index && (
              <div className="ml-12 max-w-[895px] text-sm sm:text-base md:text-xl font-inter text-[#011627] transition-all">{t(`${item.answer}`)}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Topics;
