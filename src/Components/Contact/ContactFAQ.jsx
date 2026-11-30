import { useState } from "react";
import { useTranslation } from "react-i18next";

import { FiArrowRight, FiChevronDown } from "react-icons/fi";
import { FaBullhorn } from "react-icons/fa";

import "../../Styles/contact.css";
import { useNavigate } from "react-router-dom";

// =========================================================================
// CONTACT FAQ Component (Main)
// =========================================================================
export const ContactFAQ = () => {
  const { t } = useTranslation();

  const [openContactFaq, setOpenContactFaq] = useState(null);

  const navigate = useNavigate();

  const handleContactFaqToggle = (faqId) => {
    // Update the currently open FAQ
    setOpenContactFaq((currentFaqId) =>
      // If the clicked FAQ is already open, close it
      currentFaqId === faqId
        ? null
        : // Otherwise, open the clicked FAQs
          faqId,
    );
  };

  // CONTACT FAQ DATA
  const contactFaqData = [
    {
      id: "projects",
      question: t("contact.contactFAQs.items.projects.question"),
      answer: t("contact.contactFAQs.items.projects.answer"),
    },
    {
      id: "technologies",
      question: t("contact.contactFAQs.items.technologies.question"),
      answer: t("contact.contactFAQs.items.technologies.answer"),
    },
    {
      id: "contact",
      question: t("contact.contactFAQs.items.contact.question"),
      answer: t("contact.contactFAQs.items.contact.answer"),
    },
  ];

  return (
    <section className="contact-faq-section">
      <div className="container">
        <div className="row g-5">
          {/* Left Side */}
          <div className="col-lg-7 order-2 order-lg-1">
            <div className="contact-faq-wrapper">
              <div className="contact-faq-heading">
                <div>
                  <h3 className="contact-faq-title">
                    {t("contact.contactFAQs.heading.title")}
                  </h3>
                  <p className="contact-faq-text">
                    {t("contact.contactFAQs.heading.description")}
                  </p>
                </div>
                <button
                  type="button"
                  className="contact-faq-btn"
                  onClick={() => navigate("/FAQs")}
                >
                  {t("contact.contactFAQs.heading.button")}
                  <FiArrowRight />
                </button>
              </div>
              {/* FAQs LIST */}
              <div className="contact-faq-list">
                {contactFaqData.map((faq) => {
                  return (
                    <ContactFAQItem
                      key={faq.id}
                      id={faq.id}
                      question={faq.question}
                      answer={faq.answer}
                      isOpen={openContactFaq === faq.id}
                      onToggle={() => handleContactFaqToggle(faq.id)}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-lg-5 order-1 order-lg-2">
            <div className="contact-faq-cta">
              {/* CTA = Call to Action for invitation or cooperation */}
              <div className="contact-faq-icon">
                <FaBullhorn size={24} />
              </div>
              <h3 className="contact-faq-cta-title">
                {t("contact.contactFAQs.cta.title")}{" "}
                <br className="d-sm-none d-lg-block" />
                {t("contact.contactFAQs.cta.highlight")}
              </h3>
              <p className="contact-faq-cta-text">
                {t("contact.contactFAQs.cta.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// =========================================================================
// CONTACT FAQs ITEM
// =========================================================================
export function ContactFAQItem({ id, question, answer, isOpen, onToggle }) {
  // Create a unique ID for the FAQ answer
  const answerId = `contact-faq-answer-${id}`;

  return (
    // Add "is-open" class when this FAQ item is open
    <div className={`contact-faq-item ${isOpen ? "is-open" : ""}`}>
      <button
        type="button"
        className="contact-faq-question-btn"
        onClick={onToggle} // Toggle this FAQ when the button is clicked
        aria-expanded={isOpen}
        aria-controls={answerId}
      >
        <span className="contact-faq-question">{question}</span>

        <span className="contact-faq-arrow" aria-hidden="true">
          <FiChevronDown />
        </span>
      </button>

      {/* Show the answer only when the FAQ is open */}
      {isOpen && (
        <div id={answerId} className="contact-faq-answer">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}
