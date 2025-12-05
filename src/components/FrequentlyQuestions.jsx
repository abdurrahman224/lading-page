
import { RiArrowDropDownFill } from "react-icons/ri";



import { useState } from "react";
export default function FrequentlyQuestions() {
  const [expanded, setExpanded] = useState(null);

  const faqs = [
    { question: "Is this the official OFll test?", answer: "No answer provided" },
    { question: "Can I use it offline?", answer: "No answer provided" },
    {
      question: "How long should I study?",
      answer: "We recommend at least 30 minutes per day for best results.",
    },
    { question: "Can I cancel my subscription anytime?", answer: "No answer provided" },
    { question: "What makes this app different?", answer: "No answer provided" },
  ];

  return (
    <div id="faq" className="bg-white py-12  md:pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12">
          Frequently Asked Questions
        </h1>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-xl shadow-lg overflow-hidden transition-all duration-300`}
            >
              <button
                onClick={() => setExpanded(expanded === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-100 transition-colors"
              >
                <span className={`text-left text-sm sm:text-base font-${expanded === index ? "bold" : "medium"} text-gray-800`}>
                  {faq.question}
                </span>
                  <RiArrowDropDownFill
                size={40}
                className={`flex-shrink-0 transition-transform font-bold ${
                  expanded === index ? 'rotate-180' : ''
                } text-[#898B8E]`}/>
              </button>

              {expanded === index && (
                <div className="px-6 pb-4 text-sm sm:text-base text-gray-700">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
