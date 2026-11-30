// import { useTranslation } from "react-i18next";

import { HomeCarousel } from "../Components/Home/HomeCarousel";
import { Service } from "../Components/Home/Service";
import { TechStack } from "../Components/Home/TechStack";
import { Project } from "../Components/Home/Project";

export const Home = () => {
  // const { t } = useTranslation();

  return (
    <div>
      <HomeCarousel />
      <Service />
      <TechStack />
      <section id="projects">
        <Project />
      </section>
    </div>
  );
};
