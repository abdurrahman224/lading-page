import Button from "./ui/Button";
import { BiCheckDouble } from "react-icons/bi";

const pricingPlans = [
  {
    id: "freemium",
    name: "Freemium Plan",
    price: { amount: 0.0, currency: "EUR", billing: "monthly" },
    features: ["Access to 20% of the content", "1 free mock exam", "Native advertisements"],
  },
  {
    id: "premium-monthly",
    name: "Premium Monthly",
    price: { amount: 9.99, currency: "EUR", billing: "monthly" },
    features: ["Unlimited access to all content", "Unlimited mock exams", "Ad-free experience", "Detailed statistics"],
  },
  {
    id: "premium-annual",
    name: "Premium Annual",
    price: { amount: 79.99, currency: "EUR", billing: "yearly" },
    savings: "3% savings on the monthly price",
    features: ["All Premium benefits", "Exclusive bonus content"],
  },
  {
    id: "additional-options",
    name: "Additional Options",
    additionalOptions: ["7-day free trial", "Launch offers", "Referral promo codes"],
  },
];

const BestPlanSection = () => {
  return (
    <div id="pricing" className="bg-[#00003D]  py-15 md:py-32 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-white font-bold text-3xl  md:text-4xl mb-2">
            Find Your Best Plan
          </h2>
          <p className="text-[#E8E8E8] text-base md:text-lg">
            No contracts. No surprise fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className="flex flex-col bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-shadow"
            >
              {/* Card Header */}
              <div className="flex flex-col gap-2 flex-grow mb-4">
                <p className="text-gray-900 font-bold text-base  sm:text-xl">{plan.name}</p>
                {plan.price && (
                  <h3 className="text-blue-900 font-bold text-base sm:text-xl">
                    {plan.price.currency === "EUR" ? "€" : "$"}
                    {plan.price.amount.toFixed(2)}/
                    {plan.price.billing === "monthly" ? "month" : "year"}
                  </h3>
                )}

                {/* Features List */}
                {plan.features &&
                  plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-700 text-sm sm:text-base">
                       <BiCheckDouble  className="text-[#000000] w-5 h-5 " /> 
                      {feature}
                    </div>
                  ))}

                {/* Additional Options */}
                {plan.additionalOptions &&
                  plan.additionalOptions.map((option, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-700 text-sm sm:text-base">
                       <BiCheckDouble  className="text-[#000000] w-5 h-5 " /> 
                      {option}
                    </div>
                  ))}
              </div>

              {/* Button */}
              <Button className="w-full mt-auto py-2 sm:py-3 text-sm sm:text-base flex justify-center items-center">
  Get Started
</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BestPlanSection;
