import { useTranslation } from "react-i18next";

import { FaCode, FaReact, FaPaintBrush } from "react-icons/fa";

import "../../Styles/Home/service.css";

export const Service = () => {
  const { t } = useTranslation();

  const services = [
    {
      id: 1,
      icon: FaCode,
      iconClass: "frontend-icon",
      title: t("home.services.items.frontend.title"),
      description: t("home.services.items.frontend.description"),
    },
    {
      id: 2,
      icon: FaReact,
      iconClass: "react-icon",
      title: t("home.services.items.react.title"),
      description: t("home.services.items.react.description"),
    },
    {
      id: 3,
      icon: FaPaintBrush,
      iconClass: "design-icon",
      title: t("home.services.items.responsiveDesign.title"),
      description: t("home.services.items.responsiveDesign.description"),
    },
  ];

  return (
    <section className="service-section" id="services">
      <div className="container">
        {/* Service Heading --------------------- */}
        <div className="service-heading">
          <p className="service-label"> {t("home.services.heading.label")}</p>
          <h3 className="service-heading-title">
            {t("home.services.heading.title")}
          </h3>
          <p className="service-text">
            {t("home.services.heading.description")}
          </p>
        </div>

        {/* Service Cards ---------------------- */}
        <div className="row g-4 justify-content-center">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div className="col-12 col-md-6 col-lg-4" key={service.id}>
                <article className="service-card">
                  <div className={`service-icon ${service.iconClass}`}>
                    <Icon />
                  </div>

                  <h3 className="service-title">{service.title}</h3>

                  <p className="service-description">{service.description}</p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
