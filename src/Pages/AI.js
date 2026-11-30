import { useTranslation } from "react-i18next";

import aiDesktop from "../Assets/Images/light/ai-desktop.png";
import aiMobile from "../Assets/Images/light/ai-mobile.png";
import "../Styles/ai.css";

export const AI = () => {
  const { t } = useTranslation();

  return (
    <section className="ai-page">
      <picture className="ai-picture">
        <source media="(max-width: 768px)" srcSet={aiMobile} />
        <img src={aiDesktop} className="ai-background" alt="Futuristic AI" />
      </picture>

      <h1 className="ai-title">
        {t("ai.features")}
        <br />
        {t("ai.comingSoonTitle")}
        <span className="dots">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </h1>
    </section>
  );
};
