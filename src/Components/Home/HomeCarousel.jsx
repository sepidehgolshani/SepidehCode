import { useTranslation } from "react-i18next";

import { FiArrowRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import lightImage1 from "../../Assets/Images/light/light-carousel-image1.png";
import lightImage2 from "../../Assets/Images/light/light-carousel-image2.png";
import lightImage3 from "../../Assets/Images/light/light-carousel-image3.png";
import lightImage4 from "../../Assets/Images/light/light-carousel-image4.png";
import lightImage5 from "../../Assets/Images/light/light-carousel-image5.png";

import darkImage1 from "../../Assets/Images/dark/dark-carousel-image1.png";
import darkImage2 from "../../Assets/Images/dark/dark-carousel-image2.png";
import darkImage3 from "../../Assets/Images/dark/dark-carousel-image3.png";
import darkImage4 from "../../Assets/Images/dark/dark-carousel-image4.png";
import darkImage5 from "../../Assets/Images/dark/dark-carousel-image5.png";

import "../../Styles/Home/homeCarousel.css";

export const HomeCarousel = () => {
  const { t } = useTranslation();

  return (
    <div
      id="homeCarousel"
      className="carousel slide"
      data-bs-ride="carousel"
      data-bs-touch="true"
    >
      {/* INDICATORS */}
      <div className="carousel-indicators">
        {[0, 1, 2, 3, 4].map((index) => (
          <button
            key={index}
            type="button"
            data-bs-target="#homeCarousel"
            data-bs-slide-to={index}
            className={index === 0 ? "active" : ""}
            aria-label={`Slide ${index + 1}`}
            aria-current={index === 0 ? "true" : undefined}
          />
        ))}
      </div>

      {/* CAROUSEL ITEM ------------------ */}
      <div className="carousel-inner">
        {/* SLIDE 1 */}
        <div className="carousel-item active">
          <div className="carousel-content">
            {/* HEADING */}
            <div className="carousel-heading">
              <div className="carousel-label">
                {t("home.carousel.slide1.label")}
              </div>
              <div className="carousel-title">
                {t("home.carousel.slide1.title")}
                <br />
                <h1 className="gradient-title">
                  {t("home.carousel.slide1.highlight")}
                </h1>
              </div>
              <span className="carousel-text">
                {t("home.carousel.slide1.description")}
              </span>
              {/* BUTTON */}
              <a href="#projects" className="btn view-projects-btn">
                {t("home.carousel.slide1.button")}
                <FiArrowRight />
              </a>
            </div>

            {/* IMAGE */}
            <div className="carousel-image-wrapper">
              <img
                src={lightImage1}
                className="light-mode-image"
                alt="Web development"
              />
              <img
                src={darkImage1}
                className="dark-mode-image"
                alt="Web development"
              />
            </div>
          </div>
        </div>

        {/* SLIDE 2 */}
        <div className="carousel-item">
          <div className="carousel-content">
            {/* HEADING */}
            <div className="carousel-heading">
              <div className="carousel-label">
                {t("home.carousel.slide2.label")}
              </div>

              <div className="carousel-title">
                <span className="html-text">HTML </span>
                <span className="gradient-title">& </span>
                <span className="css-text">CSS</span>
              </div>

              <span className="carousel-text">
                {t("home.carousel.slide2.description")}
              </span>
            </div>

            {/* IMAGE */}
            <div className="carousel-image-wrapper">
              <img
                src={lightImage2}
                className="light-mode-image"
                alt="HTML & CSS"
              />
              <img
                src={darkImage2}
                className="dark-mode-image"
                alt="HTML & CSS"
              />
            </div>
          </div>
        </div>

        {/* SLIDE 3 */}
        <div className="carousel-item">
          <div className="carousel-content">
            {/* HEADING */}
            <div className="carousel-heading">
              <div className="carousel-label">
                {t("home.carousel.slide3.label")}
              </div>

              <span className="carousel-title js-text">JavaScript</span>

              <span className="carousel-text">
                {t("home.carousel.slide3.description")}
              </span>
            </div>

            {/* IMAGE */}
            <div className="carousel-image-wrapper">
              <img
                src={lightImage3}
                className="light-mode-image"
                alt="JavaScript"
              />
              <img
                src={darkImage3}
                className="dark-mode-image"
                alt="JavaScript"
              />
            </div>
          </div>
        </div>

        {/* SLIDE 4 */}
        <div className="carousel-item">
          <div className="carousel-content">
            {/* HEADING */}
            <div className="carousel-heading">
              <div className="carousel-label">
                {t("home.carousel.slide4.label")}
              </div>

              <span className="carousel-title react-text">React</span>

              <span className="carousel-text">
                {t("home.carousel.slide4.description")}
              </span>

              <a
                href="https://react.dev/"
                className="btn explore-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("home.carousel.slide4.button")}
                <FiArrowRight />
              </a>
            </div>

            {/* IMAGE */}
            <div className="carousel-image-wrapper">
              <img src={lightImage4} className="light-mode-image" alt="React" />
              <img src={darkImage4} className="dark-mode-image" alt="React" />
            </div>
          </div>
        </div>

        {/* SLIDE 5 */}
        <div className="carousel-item">
          <div className="carousel-content">
            {/* HEADING */}
            <div className="carousel-heading carousel-title-col">
              <div className="carousel-label">
                {t("home.carousel.slide5.label")}
              </div>

              <span className="learn">{t("home.carousel.slide5.learn")}</span>

              <span className="build">{t("home.carousel.slide5.build")}</span>

              <span className="grow">{t("home.carousel.slide5.grow")}</span>

              <span className="carousel-text">
                {t("home.carousel.slide5.description")}
              </span>
            </div>

            {/* IMAGE */}
            <div className="carousel-image-wrapper">
              <img
                src={lightImage5}
                className="light-mode-image"
                alt="Learning and Growing"
              />
              <img
                src={darkImage5}
                className="dark-mode-image"
                alt="Learning and Growing"
              />
            </div>
          </div>
        </div>
      </div>

      {/* PREVIOUS BUTTON ------------------ */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#homeCarousel"
        data-bs-slide="prev"
      >
        <FiChevronLeft className="carousel-arrow" />
      </button>

      {/* NEXT BUTTON ------------------ */}
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#homeCarousel"
        data-bs-slide="next"
      >
        <FiChevronRight className="carousel-arrow" />
      </button>
    </div>
  );
};
