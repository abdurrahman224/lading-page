export default function FrenchNaturalizationBanner() {
  return (
   <div id="testimonials"  className=" pt-12 md:pt-32">
     <div 
      className="relative w-full h-[470px] bg-no-repeat  bg-cover bg-[url(/image/image.png)]  bg-center    " // bg-cover bg-center overflow-hidden "
      
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 md:bg-black/30"></div>

      {/* Content */}
      <div className="relative z-20 flex items-center justify-center px-4 sm:px-6 md:px-10 h-full">
        <div className="text-center max-w-xl sm:max-w-2xl md:max-w-3xl">
          {/* Heading */}
          <h1 className="text-[30px] md:text-[40px] font-bold text-white mb-4 sm:mb-6 leading-tight drop-shadow-2xl">
            Ready to Pass Your French
            <br />
            Naturalization Test?
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl text-[#FFFFFF] mb-6 sm:mb-10 drop-shadow-xl font-light">
            Join thousands of successful candidates who prepared with us.
          </p>

          {/* CTA Button */}
     <div id="home" className="flex justify-center">
  <button 
    className="bg-gradient-to-r from-[#E1000F] to-[#3333A7] 
               text-white font-semibold py-2.5  px-8
               rounded-lg text-base sm:text-lg 
               shadow-xl hover:shadow-2xl 
               transform hover:scale-105 active:scale-95 
               transition-all duration-300"
  >
    Start Free
  </button>


  
</div>
        </div>
      </div>
    </div>
   </div>
  );
}
