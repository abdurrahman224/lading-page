import { HiLightBulb } from "react-icons/hi";
import { FaLocationArrow } from "react-icons/fa";

export default function ChallengeCards() {
  const challengeData = [
    {
      title: "Industry Challenges",
      icon: (
        <HiLightBulb
          size={40}
          className="bg-gradient-to-r from-[#AFD4FF]  to-[#FFFFFF]   rounded-xl text-[#10A8FF] "
        />
      ),
      items: [
        "Official resources are scattered",
        "No clear progress tracking",
        "No realistic mock exams",
        "Low motivation and engagement",
      ],
    },
    {
      title: "How We Help You",
      icon: (
        <HiLightBulb
          size={40}
          className="bg-gradient-to-r from-[#AFD4FF]  to-[#FFFFFF]   rounded-xl text-[#10A8FF] "
        />
      ),

      items: [
        "Learn through illustrated revision sheets",
        "Practice with real mock exams",
        "Track your progress and improvements",
        "Stay motivated with points, badges & streaks",
      ],
    },
  ];

  return (
    <div>
      <div>
        <div
          id="problem-solution"
          className="max-w-7xl mx-auto px-4 py-16 md:pt-32 "
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
            {challengeData.map((card, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-red-50 via-indigo-100 to-white rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4 py-5 sm:mb-6">
                  <span className="text-2xl">{card.icon}</span>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
                    {card.title}
                  </h2>
                </div>

                {/* Label */}

                {/* Content Box */}
                <div className="bg-white rounded-2xl p-4 sm:p-6 ">
                  <span className="text-2xl font-semibold text-[#333333] ">
                    {idx === 0
                      ? "Example Challenges:"
                      : "Tailored AI solutions:"}
                  </span>

                  {card.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-start gap-3 pt-2">
                      <span className="text-[#10A8FF] text-base mt-1.5 rotate-45 py-3.5  ">
                        <FaLocationArrow size={30} />
                      </span>

                      <div className="border-b-  border-dashed border-[#E1E4EB]">
                        <p className="text-[#455564] border-b-2 border-dashed border-[#E1E4EB] text-sm sm:text-base leading-relaxed py-5 ">
                          {item}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
