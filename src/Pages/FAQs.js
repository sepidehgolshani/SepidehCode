import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import { useTranslation } from "react-i18next";

import faqImage1Light from "../Assets/Images/light/light-faq-image1.png";
import faqImage1Dark from "../Assets/Images/dark/dark-faq-image1.png";
import faqImage2Light from "../Assets/Images/light/light-faq-image2.png";
import faqImage2Dark from "../Assets/Images/dark/dark-faq-image2.png";

import "../Styles/faqs.css";

// const faqItems = [
//   {
//     id: 1,
//     question: "Who are you, and what do you do?",
//     answer:
//       "A Frontend Developer with a Master's degree in Computer Engineering and a Bachelor's degree in Information Technology, specializing in building responsive, user-friendly websites using modern web technologies.",
//   },
//   {
//     id: 2,
//     question: "What technologies and programming languages are used?",
//     answer:
//       "HTML5, CSS3, Bootstrap, JavaScript, and React are used to build responsive and interactive web interfaces with clean code and consistent user experiences.",
//   },
//   {
//     id: 3,
//     question: "What projects have been developed?",
//     answer:
//       "Three portfolio projects have been developed, including an e-commerce website for beauty and personal care products and another for electronics, digital devices, and computer accessories. These projects demonstrate frontend development skills, responsive design, and user experience principles.",
//   },
//   {
//     id: 4,
//     question: "Are the websites responsive and mobile-friendly?",
//     answer:
//       "Yes. The websites are designed to adapt to different screen sizes, including mobile phones, tablets, and desktop computers, using CSS, Bootstrap, and responsive layout techniques.",
//   },
//   {
//     id: 5,
//     question: "How is web design and user experience approached?",
//     answer:
//       "The focus is on creating clean, intuitive, and user-friendly interfaces through thoughtful layouts, typography, spacing, navigation, and responsive design.",
//   },
//   {
//     id: 6,
//     question: "How is a website built from scratch?",
//     answer:
//       "The process begins with defining the website's purpose and structure, followed by building the interface with HTML, styling it with CSS and Bootstrap, implementing interactive features with JavaScript or React, and testing responsiveness and functionality.",
//   },
//   {
//     id: 7,
//     question: "Is development performed independently or as part of a team?",
//     answer:
//       "Both independent development and teamwork are valuable. Effective task management, problem-solving, clear communication, and constructive feedback contribute to successful project outcomes.",
//   },
//   {
//     id: 8,
//     question: "How is clean and maintainable code ensured?",
//     answer:
//       "Clean and maintainable code is supported by meaningful naming conventions, consistent formatting, organized project structures, reusable components where appropriate, and minimal code duplication.",
//   },
//   {
//     id: 9,
//     question: "What interactive features are implemented?",
//     answer:
//       "Interactive features may include navigation menus, buttons, form validation, dynamic interface elements, and other JavaScript-powered interactions that improve usability.",
//   },
//   {
//     id: 10,
//     question: "Are registration and contact forms functional?",
//     answer:
//       "Frontend forms can include input handling, validation, and user-friendly feedback. Database storage, authentication, and server-side form processing require backend integration.",
//   },
//   {
//     id: 11,
//     question: "Is backend development and database integration supported?",
//     answer:
//       "The primary focus is frontend development, including HTML, CSS, Bootstrap, JavaScript, and React. Backend development and database integration represent additional areas for future learning and expansion.",
//   },
//   {
//     id: 12,
//     question: "How are bugs identified and fixed?",
//     answer:
//       "Bugs are addressed by identifying the source of the issue, reviewing the relevant code, using browser developer tools when appropriate, testing possible solutions, and verifying the results.",
//   },
//   {
//     id: 13,
//     question: "Are Git and GitHub used for version control?",
//     answer:
//       "Git and GitHub support version control, code history, collaboration, and project management. Their use depends on the workflow and requirements of each project.",
//   },
//   {
//     id: 14,
//     question: "How is website performance and loading speed optimized?",
//     answer:
//       "Performance can be improved through image optimization, efficient code, reduced unnecessary resources, and responsive layouts that provide a smoother experience across devices and network conditions.",
//   },
//   {
//     id: 15,
//     question: "How are websites made accessible to different users?",
//     answer:
//       "Accessibility is supported through semantic HTML, meaningful labels, readable typography, sufficient color contrast, logical page structures, and keyboard-friendly navigation.",
//   },
//   {
//     id: 16,
//     question: "Are the websites compatible with different browsers?",
//     answer:
//       "Cross-browser compatibility is supported by following modern web standards, checking CSS and JavaScript behavior, and testing important interface elements across commonly used browsers.",
//   },
//   {
//     id: 17,
//     question: "Why is Bootstrap used in web projects?",
//     answer:
//       "Bootstrap provides a responsive grid system and reusable UI components that help create consistent layouts efficiently, while CSS customization allows greater control over the visual design.",
//   },
//   {
//     id: 18,
//     question: "When is React preferred over vanilla JavaScript?",
//     answer:
//       "React is useful for component-based interfaces and dynamic applications with reusable UI elements. Vanilla JavaScript is often sufficient for simpler interactions and smaller projects.",
//   },
//   {
//     id: 19,
//     question: "How are basic frontend security concerns addressed?",
//     answer:
//       "Frontend security practices include careful handling of user input, avoiding unsafe DOM manipulation, and understanding the limitations of client-side validation. Authentication, authorization, and sensitive data protection require appropriate backend controls.",
//   },
//   {
//     id: 20,
//     question: "How are websites deployed and published online?",
//     answer:
//       "Static websites can be published using hosting platforms such as GitHub Pages or Netlify. The appropriate deployment method depends on the project's architecture, requirements, and hosting environment.",
//   },
//   {
//     id: 21,
//     question: "How are project timelines and deadlines managed?",
//     answer:
//       "Project timelines are managed by dividing work into smaller tasks, prioritizing essential features, estimating effort, tracking progress, and testing each stage throughout development.",
//   },
//   {
//     id: 22,
//     question: "How are feedback and requested changes handled?",
//     answer:
//       "Feedback is incorporated through clear communication, requirement clarification, prioritization of requested changes, and iterative improvements based on usability and project goals.",
//   },
//   {
//     id: 23,
//     question: "How are web development skills kept up to date?",
//     answer:
//       "Continuous learning is supported through hands-on projects, technical documentation, exploration of modern web technologies, and ongoing practice with JavaScript, React, and responsive design.",
//   },
//   {
//     id: 24,
//     question: "How can potential clients or employers get in touch?",
//     answer:
//       "For job opportunities, collaborations, or project inquiries, please use the contact form or contact details available on this portfolio website.",
//   },
// ];

// ********************************************************************************************************

export const FAQs = () => {
  const { t } = useTranslation();

  const faqItems = Array.from({ length: 24 }, (_, index) => {
    const id = index + 1;
    return {
      id,
      question: t(`faqs.items.${id}.question`),
      answer: t(`faqs.items.${id}.answer`),
    };
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(faqItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = faqItems.slice(startIndex, startIndex + itemsPerPage);

  const navigate = useNavigate();

  return (
    <section className="faq-section">
      {/* FAQs SECTION */}
      <div className="container">
        <div className="row">
          {/* LEFT SIDE (HEADER) */}
          <div className="col-lg-6">
            <div className="faq-heading">
              <p className="faq-label"> {t("faqs.heading.label")}</p>
              <h1 className="faq-title">
                {t("faqs.heading.title")} <br />{" "}
                <span>{t("faqs.heading.highlight")}</span>
              </h1>
              <p className="faq-description">{t("faqs.heading.description")}</p>
              <div className="faq-image">
                <img
                  src={faqImage1Light}
                  className="light-mode-image"
                  alt="FAQs illustration"
                />
                <img
                  src={faqImage1Dark}
                  className="dark-mode-image"
                  alt="FAQs illustration"
                />
              </div>
            </div>
          </div>

          {/* RIGHT SIDE (ACCORDION) */}
          <div className="col-lg-6 align-self-center">
            <div className="accordion faq-accordion" id="faqAccordion">
              {currentItems.map((item) => (
                <div className="accordion-item" key={item.id}>
                  {/* ACCORDION HEADER */}
                  <h2 className="accordion-header" id={`heading${item.id}`}>
                    <button
                      type="button"
                      className="accordion-button collapsed"
                      data-bs-toggle="collapse"
                      data-bs-target={`#collapse${item.id}`}
                    >
                      <span className="faq-number">
                        {String(item.id).padStart(2, "0")}
                        {/* Convert the ID to a string and make sure it is always at least 2 characters long by adding 0 at the beginning if necessary. like 01, 02, 03,... */}
                      </span>
                      <span className="faq-question">{item.question}</span>
                    </button>
                  </h2>

                  {/* ACCORDION BODY */}
                  <div
                    className="accordion-collapse collapse"
                    id={`collapse${item.id}`}
                    data-bs-parent="#faqAccordion" // only one accordion item can be open at a time.
                  >
                    <div className="accordion-body">{item.answer}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* PAGINATION */}
            <div className="faq-pagination">
              <button
                type="button"
                className="pagination-arrow"
                onClick={() => setCurrentPage((prev) => prev - 1)}
                disabled={currentPage === 1}
              >
                <span className="previous-text">
                  {" "}
                  {t("faqs.pagination.previous")}
                </span>
                <span className="previous-icon">‹‹</span>
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                //_ → the current item/value, but we don't need it , index → the item's position, starting from 0
                // Create one button for each page
                <button
                  key={index + 1} // Give each button a unique key: 1, 2, 3...
                  type="button"
                  className={currentPage === index + 1 ? "active" : ""}
                  // Add "active" when this button is the current page
                  onClick={() => setCurrentPage(index + 1)}
                  // Change the current page when the button is clicked
                >
                  {index + 1}
                  {/* display number of the page */}
                </button>
              ))}

              <button
                type="button"
                className="pagination-arrow"
                onClick={() => setCurrentPage((prev) => prev + 1)}
                disabled={currentPage === totalPages}
              >
                <span className="next-text"> {t("faqs.pagination.next")}</span>
                <span className="next-icon">››</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* COVER SECTION */}
      <div className="faq-cover-section">
        {/* IMAGE */}
        <img
          src={faqImage2Light}
          className="faq-cover-image light-mode-image"
          alt="FAQ cover"
        />
        <img
          src={faqImage2Dark}
          className="faq-cover-image dark-mode-image"
          alt="FAQ cover"
        />
        {/* HEADING */}
        <div className="faq-cover-heading">
          <h1 className="faq-title">
            {t("faqs.cover.title")}{" "}
            <span className="text-blue"> {t("faqs.cover.highlight")}</span>
          </h1>
          <p className="faq-description">{t("faqs.cover.description")}</p>
          <button
            type="button"
            className="faq-cover-btn"
            onClick={() => navigate("/contact")}
          >
            {t("faqs.cover.button")} <FiArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};
