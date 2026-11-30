import { useTranslation } from "react-i18next";

import lightStoryImage from "../../Assets/Images/light/light-about-professioanal-story-image.png";
import darkStoryImage from "../../Assets/Images/dark/dark-about-professioanal-story-image.png";

import "../../Styles/about.css";

export const ProfessionalStory = () => {
  const { t } = useTranslation();

  return (
    <section className="professional-section">
      <div className="container-fluid">
        <div className="row align-items-center g-5">
          {/* IMAGE */}
          <div className="col-lg-5 ps-0 order-2 order-lg-1">
            <div className="story-image-wrapper">
              <img
                src={lightStoryImage}
                alt="ProfessionalStory"
                className="story-image light-mode-image"
              />
              <img
                src={darkStoryImage}
                alt="ProfessionalStory"
                className="story-image dark-mode-image"
              />
            </div>
          </div>

          {/* CONTENT */}
          <div className="col-lg-7 order-1 order-lg-2">
            <div className="professional-story-heading">
              <p className="about-label">
                {t("about.professionalStory.label")}
              </p>

              <h1 className="about-title">
                {t("about.professionalStory.title.firstLine")}
                <br />
                {t("about.professionalStory.title.secondLine")}
              </h1>

              <p className="about-description ">
                {t("about.professionalStory.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
