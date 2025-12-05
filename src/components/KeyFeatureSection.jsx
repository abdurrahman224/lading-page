
import Button from "./ui/Button";

import { TiWorld } from "react-icons/ti";
import { GiProgression } from "react-icons/gi";
import { IoShieldCheckmark, IoSettingsOutline } from "react-icons/io5";
import { FaChartPie } from "react-icons/fa";

const features = [
  {
    title: "Official & Updated Content",
    description:
      "All lessons and questions are based on the latest OFII program, reviewed regularly to stay up to date.",
    icon: IoSettingsOutline,
  },
  {
    title: "Unlimited Mock Exams",
    description:
      "Practice as many 40-question tests as you like — same format, same timing, same difficulty as the real exam.",
    icon: FaChartPie,
  },
  {
    title: "Personalized Learning",
    description:
      "Get recommendations based on your weak areas, daily study habits, and performance history.",
    icon: IoShieldCheckmark,
  },
  {
    title: "Progress Tracking",
    description:
      "Visual dashboards, statistics, and daily goals keep you focused and consistent.",
    icon: GiProgression,
  },
  {
    title: "Gamified Experience",
    description:
      "Earn points, unlock badges, and compete with others for extra motivation.",
    icon: TiWorld,
  },
];

const KeyFeatureSection = () => {
  return (
    <div id="features" className="max-w-7xl mx-auto px-4 pb-16 md:py-20">
      <div className="flex flex-col-reverse items-center lg:flex-row gap-10">

        {/* LEFT TEXT SIDE */}
        <div className="flex-1 flex flex-col justify-center items-start sm:px-6 lg:px-0">
          <h2 className="text-black font-bold text-3xl sm:text-4xl md:text-5xl mb-6 leading-tight">
            Key Features
          </h2>

          <div className="space-y-5 mb-8">
            {features.map((feature, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0">
                  <feature.icon className="w-6 h-6 md:w-8 md:h-8 text-blue-500" />
                </div>

                <div>
                  <h3 className="text-base md:text-lg font-bold text-[#0B0B0B]">
                    {feature.title}
                  </h3>
                  <p className="text-[#434343] text-sm md:text-base">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Button className="py-3 text-base flex justify-center items-center">
            Start Your Preparation Now
          </Button>
        </div>

        {/* RIGHT IMAGE SIDE */}
        <div className="flex-1 flex justify-center lg:justify-end w-full md:h-[70vh] ">
          <img
            src="/image/hero.png"
            alt="Hero"
            className="w-full h-full object-cover transition-all duration-700"
          />
        </div>

      </div>
    </div>
  );
};

export default KeyFeatureSection;

