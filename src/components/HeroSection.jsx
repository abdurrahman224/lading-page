import Button from "./ui/Button";
//  import bgImg from "../../public/image/France.png";
import heroImg from "/image/hero.png";

const HeroSection = () => {
  return (
<div
  id="home"
  className="relative overflow-hidden bg-[#5555ffcc] bg-bottom bg-size-[auto_120px] md:bg-size-[auto_400px]   lg:bg-size-[auto_430px] bg-no-repeat bg-[url(/image/France.png)]"
>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 md:bg-black/30"></div>
      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto flex flex-col-reverse md:flex-col lg:flex-row-reverse justify-between  pt-20 pb-10 md:py-20  lg:py-15 items-center md:-top-10 md:left-6">
<div className="flex flex-col gap-5 text-center md:text-left md:order-1  "> 
  <h2 className="text-white font-bold text-xl md:text-5xl leading-snug"> Pass Your French Naturalization Test with Confidence </h2> 
  <p className="text-white leading-relaxed text-base"> Master the official 40-question format through interactive lessons, mock exams, and intelligent progress tracking — all in one app. </p> 


  <div className="flex justify-center lg:justify-start px-4 lg:px-0 "> 
    <Button className="w-full sm:w-auto justify-center bg-gradient-to-r from-[#E1000F] to-[#3333A7] text-white font-semibold rounded-lg shadow-lg hover:scale-105 transform transition"> Download App </Button> 
    </div> 
    </div>

        {/* Hero Image */}
   


  <div className="  relative w-full h-[48vh]  lg:h-[75vh]  lg:top-10  lg:-left-8 overflow-hidden">
  <img
    src={heroImg}
    alt="Hero"
    className="w-full h-full object-cover transition-all duration-700 ease-in-out group-hover:object-[110%]"
  />
</div>

      </div>
    </div>
  );
};

export default HeroSection;

