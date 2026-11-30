import { useTranslation } from "react-i18next";

import lightProfileImage from "../../Assets/Images/light/lightProfile.png";
import darkProfileImage from "../../Assets/Images/dark/darkProfile.png";

import "../../Styles/about.css";

export const AboutHeader = () => {
  const { t } = useTranslation();

  return (
    <section className="about-header">
      <div className="container">
        <div className="row align-items-center g-4">
          {/* HEADING --------------------------------*/}
          <div className="col-lg-6">
            <div className="about-heading">
              <p className="about-label"> {t("about.header.label")}</p>
              <h3 className="about-title">
                {t("about.header.title.firstLine")}
                <br />
                {t("about.header.title.secondLine")}
              </h3>
              <p className="about-description">
                {t("about.header.description")}
              </p>
            </div>
          </div>

          {/* IMAGE --------------------------------- */}
          <div className="col-lg-6">
            <div className="about-header-image-section">
              <div className="about-header-image-wrapper">
                <img
                  src={lightProfileImage}
                  alt="Sepideh"
                  className="about-header-image light-mode-image"
                />
                <img
                  src={darkProfileImage}
                  alt="Sepideh"
                  className="about-header-image dark-mode-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
