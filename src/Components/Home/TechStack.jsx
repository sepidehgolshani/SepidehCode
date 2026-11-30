import { useTranslation } from "react-i18next";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGithub,
  FaCode,
} from "react-icons/fa";

import { SiPython } from "react-icons/si";

import "../../Styles/Home/techStack.css";

const technologies = [
  {
    id: 1,
    name: "HTML5",
    icon: FaHtml5,
    className: "html-icon",
  },
  {
    id: 2,
    name: "CSS3",
    icon: FaCss3Alt,
    className: "css-icon",
  },
  {
    id: 3,
    name: "JavaScript",
    icon: FaJs,
    className: "js-icon",
  },
  {
    id: 4,
    name: "React",
    icon: FaReact,
    className: "react-icon",
  },
  {
    id: 5,
    name: "Bootstrap",
    icon: FaBootstrap,
    className: "bootstrap-icon",
  },
  {
    id: 6,
    name: "Python",
    icon: SiPython,
    className: "python-icon",
  },
  {
    id: 7,
    name: "GitHub",
    icon: FaGithub,
    className: "github-icon",
  },
  {
    id: 8,
    name: "VS Code",
    icon: FaCode,
    className: "vscode-icon",
  },
];

export const TechStack = () => {
  const { t } = useTranslation();

  return (
    <section className="techStack-section" id="techStack">
      <div className="container">
        {/* TechStack Heading ----------------------------- */}
        <div className="tech-stack-heading">
          <p className="tech-stack-label"> {t("home.techStack.label")}</p>
          <h3 className="tech-stack-title">{t("home.techStack.title")}</h3>
          <p className="tech-stack-text">{t("home.techStack.description")}</p>
        </div>

        {/* Technology ------------------------------------ */}
        <div className="row g-2 justify-content-center">
          {technologies.map((technology) => {
            const Icon = technology.icon;
            return (
              <div
                className="col-auto d-flex justify-content-center"
                key={technology.id}
              >
                <div className="technology-card">
                  <div className={`technology-icon ${technology.className}`}>
                    <Icon />
                  </div>
                  <span className="technology-name">{technology.name}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
