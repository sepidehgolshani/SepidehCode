import { AboutHeader } from "../Components/About/AboutHeader";
import { CareerApproach } from "../Components/About/CareerApproach";
import { CareerJourney } from "../Components/About/CareerJourney";
import { ProfessionalStory } from "../Components/About/ProfessionalStory";

export const About = () => {
  return (
    <div>
      <AboutHeader />
      <section id="story">
        <ProfessionalStory />
      </section>
      <section id="skills">
        <CareerJourney />
      </section>
      <CareerApproach />
    </div>
  );
};
