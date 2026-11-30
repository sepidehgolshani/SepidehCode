import { useTranslation } from "react-i18next";

import contactHeaderImageLight from "../../Assets/Images/light/light-contact-header-image.png";
import contactHeaderImageDark from "../../Assets/Images/dark/dark-contact-header-image.png";

import "../../Styles/contact.css";

export const ContactHeader = () => {
  const { t } = useTranslation();

  return (
    <div className="contact-header-section">
      {/* IMAGE */}
      <img
        src={contactHeaderImageLight}
        className="contactHeader-image  light-mode-image"
        alt="contactHeader"
      />
      <img
        src={contactHeaderImageDark}
        className="contactHeader-image  dark-mode-image"
        alt="contactHeader"
      />
      {/* HEADING */}
      <div className="contact-heading">
        <p className="contact-label"> {t("contact.header.label")}</p>
        <h3 className="contact-title">
          {t("contact.header.title")}{" "}
          <span className="text-blue"> {t("contact.header.highlight")}</span>
        </h3>
        <p className="contact-text">{t("contact.header.description")}</p>
      </div>
    </div>
  );
};
