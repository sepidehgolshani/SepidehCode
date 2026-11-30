import { useTranslation } from "react-i18next";

import { FaGithub } from "react-icons/fa";
import projectImage1 from "../../Assets/Images/projects/project1.png";
import projectImage2 from "../../Assets/Images/projects/project2.png";
import projectImage3 from "../../Assets/Images/dark/project3.png";

import "../../Styles/Home/project.css";

export const Project = () => {
  const { t } = useTranslation();

  const projects = [
    {
      id: 1,
      title: t("home.projects.items.electronicsStore.title"),
      description: t("home.projects.items.electronicsStore.description"),
      image: projectImage2,
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "React"],
      githubUrl: "https://sepidehgolshani.github.io/SG-Store/",
    },
    {
      id: 2,
      title: t("home.projects.items.beautyStore.title"),
      description: t("home.projects.items.beautyStore.description"),
      image: projectImage1,
      technologies: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://sepidehgolshani.github.io/SGcosmetics/",
    },
    {
      id: 3,
      title: t("home.projects.items.portfolio.title"),
      description: t("home.projects.items.portfolio.description"),
      image: projectImage3,
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap", "React"],
      githubUrl: "https://github.com/sepidehgolshani/SepidehCode.git",
    },
  ];

  return (
    <div className="projects-section">
      <div className="container">
        {/* HEADING ----------------------------------*/}
        <div className="project-heading">
          <p className="project-label"> {t("home.projects.heading.label")}</p>
          <h3 className="project-heading-title">
            {t("home.projects.heading.title")}
          </h3>
          <p className="project-text">
            {t("home.projects.heading.description")}
          </p>
        </div>

        {/* PROJECT --------------------------------- */}
        <div className="row g-4 justify-content-center">
          {projects.map((project) => (
            <div className="col-12 col-md-6 col-lg-4" key={project.id}>
              <article className="project-card">
                {/* IMAGE */}
                <div className="project-image-wrapper">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                  />
                </div>

                {/* CONTENT */}
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>

                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.technologies.map((technology) => (
                      <span className="project-tag" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* GITHUB */}
                  <div className="project-links">
                    <a
                      href={project.githubUrl}
                      className="project-link github-link"
                      target="_blank"
                      rel="noreferrer" // Prevents the browser from sending the original page's URL to the destination as a referrer. This improves privacy.
                    >
                      <FaGithub /> {t("home.projects.viewOnGithub")}
                    </a>
                  </div>
                </div>
              </article>
              {/* article tells the browser, screen readers, and search engines that this section contains independent, self-contained content. */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
