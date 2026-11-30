import { useTranslation } from "react-i18next";

import { useNavigate } from "react-router-dom";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

import logo from "../Assets/Logos/logo.png";
import "../Styles/footer.css";

export const Footer = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  return (
    <footer className="footer-section">
      <div className="container-fluid">
        <div className="d-flex flex-column">
          {/* FOOTER ROW 1 */}
          <div className="row footer-row1">
            {/* LEFT SIDE */}
            <div className="col-sm-8">
              <div className="footer-heading">
                <p className="footer-label">{t("common.footer.label")}</p>
                <h3 className="footer-title">{t("common.footer.title")}</h3>
                <p className="footer-text">{t("common.footer.description")}</p>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-sm-4 footer-contact-btn-wrapper">
              <button
                className="footer-contact-btn"
                type="button"
                onClick={() => {
                  navigate("/contact");
                  window.scrollTo(0, 0);
                }}
              >
                <span>{t("common.footer.button")}</span>
                <FiArrowRight className="footer-arrow" />
              </button>
            </div>
          </div>

          {/* FOOTER ROW 2 */}
          <div className="row footer-row2">
            {/* FOOTER BRAND */}
            <div className="col-sm-8">
              <div className="footer-brand">
                <img src={logo} className="footer-logo" alt="logo" />
                <p className="copy-right-text">
                  {t("common.footer.copyright")}
                </p>
              </div>
            </div>

            {/* Social links */}
            <div className="col-sm-4 social-link">
              <a
                href="https://github.com/sepidehgolshani"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/sepidehgolshani"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://www.instagram.com/sepidehcode?stkn=cHN5anU2NjE5eXA0/"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/message/OG46PB7EXP4EJ1/"
                aria-label="Whatsapp"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
              </a>
              <a
                href="https://www.youtube.com/@sepidehcode"
                aria-label="Youtube"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
