import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import KeyFeatureSection from "./components/KeyFeatureSection";
import BestPlanSection from "./components/BestPlanSection";
import DualCardLayout from "./components/DualCardLayout";
import StudentFeedback from "./components/StudentFeedback";
import FrequentlyQuestions from "./components/FrequentlyQuestions";
import FrenchNaturalizationBanner from "./components/FrenchNaturalizationBanner";
import ContactFooter from "./components/ContactFooter";

function App() {
  return (
    <div className="">
      <Navbar />
      <HeroSection />
      <DualCardLayout/>
      <KeyFeatureSection />
      <BestPlanSection />
      <StudentFeedback/>
      <FrequentlyQuestions/>
      <FrenchNaturalizationBanner/>
      <ContactFooter/>
    </div>
  );
}

export default App;
