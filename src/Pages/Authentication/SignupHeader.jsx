import { useTranslation } from "react-i18next";

import { FaUsers, FaBookOpen, FaBolt, FaTrophy } from "react-icons/fa";

import lightSignupCover from "../../Assets/Images/light/light-signup-cover.png";
import darkSignupCover from "../../Assets/Images/dark/dark-signup-cover.png";

import "../../Styles/Authentication/sign-up.css";

const features = [
  {
    id: 1,
    icon: FaUsers,
    titleKey: "connect",
    descriptionKey: "connectDescription",
  },
  {
    id: 2,
    icon: FaBookOpen,
    titleKey: "learn",
    descriptionKey: "learnDescription",
  },
  {
    id: 3,
    icon: FaBolt,
    titleKey: "build",
    descriptionKey: "buildDescription",
  },
  {
    id: 4,
    icon: FaTrophy,
    titleKey: "grow",
    descriptionKey: "growDescription",
  },
];

export const SignupHeader = () => {
  const { t } = useTranslation();

  return (
    <>
      <div className="signup-cover-wrapper">
        {/* Signup Cover */}
        <img
          src={lightSignupCover}
          className="signup-cover light-mode-image"
          alt="Signup Cover"
        />

        <img
          src={darkSignupCover}
          className="signup-cover dark-mode-image"
          alt="Signup Cover"
        />
        <div className="signup-cover-heading">
          <p className="signup-cover-label"> {t("auth.signUpHeader.label")}</p>
          <h3 className="signup-cover-title">
            {t("auth.signUpHeader.titleStart")}{" "}
            <span>{t("auth.signUpHeader.titleHighlight")}</span>{" "}
            {t("auth.signUpHeader.titleEnd")}
          </h3>
          <p className="signup-cover-text">
            {t("auth.signUpHeader.description")}
          </p>

          {/* Feature List */}
          <div className="signup-feature-list">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div className="signup-feature-item" key={feature.id}>
                  <div className="signup-feature-icon">
                    <Icon />
                  </div>

                  <div className="signup-feature-content">
                    <h3>
                      {t(`auth.signUpHeader.features.${feature.titleKey}`)}
                    </h3>
                    <p>
                      {t(
                        `auth.signUpHeader.features.${feature.descriptionKey}`,
                      )}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};
