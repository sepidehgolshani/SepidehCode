import { useTranslation } from "react-i18next";

import "../../Styles/about.css";

export const CareerJourney = () => {
  const { t } = useTranslation();

  const journey = [
    {
      year: "2008 - 2012",
      title: t("about.careerJourney.items.informationTechnology.title"),
      description: t(
        "about.careerJourney.items.informationTechnology.description",
      ),
    },
    {
      year: "2012 - 2013",
      title: t("about.careerJourney.items.networking.title"),
      description: t("about.careerJourney.items.networking.description"),
    },
    {
      year: "2013 - 2017",
      title: t("about.careerJourney.items.computerEngineering.title"),
      description: t(
        "about.careerJourney.items.computerEngineering.description",
      ),
    },
    {
      year: "2017 - 2018",
      title: t("about.careerJourney.items.androidDevelopment.title"),
      description: t(
        "about.careerJourney.items.androidDevelopment.description",
      ),
    },
    {
      year: "2022 - 2025",
      title: t("about.careerJourney.items.webDevelopment.title"),
      description: t("about.careerJourney.items.webDevelopment.description"),
    },
    {
      year: t("about.careerJourney.presentYear"),
      title: t("about.careerJourney.items.frontEndDevelopment.title"),
      description: t(
        "about.careerJourney.items.frontEndDevelopment.description",
      ),
      current: "true",
    },
  ];

  return (
    <section className="journey-section">
      <div className="container">
        <div className="journey-wrapper">
          <div className="about-label">{t("about.careerJourney.myJourney")}</div>
          {/* TIMELINE */}
          <div className="timeline">
            {journey.map((item) => (
              <div
                key={item.year}
                className={`timeline-item ${
                  item.current ? "timeline-item-current" : ""
                }`}
              >
                <div className="timeline-date">{item.year}</div>

                {/* CIRCLE */}
                <div className="timeline-marker">
                  <span></span>
                </div>
                {/* CONTENT */}
                <div className="timeline-content">
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
