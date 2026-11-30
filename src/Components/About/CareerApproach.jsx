import { useTranslation } from "react-i18next";

import {
  FaCode,
  FaUsers,
  FaMagnifyingGlass,
  FaBookOpen,
} from "react-icons/fa6";

import "../../Styles/about.css";

export const CareerApproach = () => {
  const { t } = useTranslation();

  const approaches = [
    {
      icon: <FaCode />,
      title: t("about.careerApproach.approaches.cleanCode.title"),
      description: t("about.careerApproach.approaches.cleanCode.description"),
    },
    {
      icon: <FaUsers />,
      title: t("about.careerApproach.approaches.userFocused.title"),
      description: t("about.careerApproach.approaches.userFocused.description"),
    },
    {
      icon: <FaMagnifyingGlass />,
      title: t("about.careerApproach.approaches.detailOriented.title"),
      description: t(
        "about.careerApproach.approaches.detailOriented.description",
      ),
    },
    {
      icon: <FaBookOpen />,
      title: t("about.careerApproach.approaches.continuousLearning.title"),
      description: t(
        "about.careerApproach.approaches.continuousLearning.description",
      ),
    },
  ];

  return (
    <section className="career-approach-section">
      <div className="container">
        <div className="career-approach-heading">
          <p className="about-label"> {t("about.careerApproach.label")}</p>
          <h3 className="about-title mb-4">
            {t("about.careerApproach.title")}
          </h3>

          <div className="row g-3">
            {approaches.map((approach, index) => (
              <div className="col-12 col-md-6 col-lg-3" key={index}>
                <article className="approach-card">
                  <div className="approach-icon">{approach.icon}</div>

                  <div className="approach-content">
                    <h3>{approach.title}</h3>
                    <p>{approach.description}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
