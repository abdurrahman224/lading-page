import { ArrowRight } from "lucide-react";
import { IoStar } from "react-icons/io5";

export default function StudentFeedback() {
  const students = [
    {
      name: "Amina B.",
      location: "Paris",
      rating: 5,
      feedback:
        "I passed my test on the first try! The app's mock exams were exactly like the real one.",
    },
    {
      name: "Karim L.",
      location: "Lyon",
      rating: 5,
      feedback:
        "Loved the flashcards and progress tracking — studying became fun.",
    },
    {
      name: "Nadia R.",
      location: "Marseille",
      rating: 5,
      feedback:
        "The personalized plan helped me focus on my weak points. Totally worth it!",
    },
  ];

  return (
    <div className="bg-[#ffffff] py-12  md:py-22">
      {/* Container with max width  */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-row items-start md:items-center justify-between mb-10 md:mb-16 gap-4 md:gap-0">
          <div>
            <p className="text-blue-500 text-base font-semibold mb-1 sm:mb-2">
              Student Feedback
            </p>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-bold text-[#202020] leading-tight">
              What Our Students Say
            </h2>
          </div>

          <a
            href="#"
            className="flex items-center text-blue-500 hover:text-blue-600 font-medium text-sm sm:text-base mt-2 md:mt-0"
          >
            View All <ArrowRight size={18} className="ml-1" />
          </a>
        </div>

        {/* Feedback Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {students.map((student, index) => (
            <div
              key={index}
              className="bg-[#F6F6F6] rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              {/* Student Header */}
              <div className="flex items-center mb-4  border-b border-[#E9EFF5] pb-4 ">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mr-3">
                  <img
                    src="https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt=""
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>

                <div className="flex flex-col gap-2" >
                  <p className="font-semibold text-[#0F1125] text-sm sm:text-base">
                    {student.name}
                  </p>
                  <p className="text-gray-600 text-xs sm:text-sm">
                    {student.location}
                  </p>
                </div>

              </div>

              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(student.rating)].map((_, i) => (
              <IoStar
  key={i}
  className="fill-[#FF7F22] text-[#FF7F22] mr-0.5 sm:mr-1 w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 "
/>

                ))}
              </div>

              {/* Feedback Text */}
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {student.feedback}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
