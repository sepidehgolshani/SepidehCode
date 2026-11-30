import { useState } from "react";
import { useTranslation } from "react-i18next";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { sendContactMessage } from "../../Services/sendContactMessage";

import {
  FiUser,
  FiMail,
  FiFileText,
  FiMessageSquare,
  FiSend,
  FiMapPin,
  FiArrowRight,
  FiCheckCircle,
  FiLinkedin,
  FiGithub,
} from "react-icons/fi";

export const ContactForm = () => {
  const { t } = useTranslation();

  // VALIDATION ************************************************************
  const sendMessageSchema = z.object({
    name: z.string().min(1, t("contact.form.validation.nameRequired")),
    email: z
      .string()
      .min(1, t("contact.form.validation.emailRequired"))
      .email(t("contact.form.validation.emailInvalid")),
    subject: z.string().min(1, t("contact.form.validation.subjectRequired")),
    message: z.string().min(1, t("contact.form.validation.messageRequired")),
  });
  // **********************************************************************

  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
    reset,
    watch,
  } = useForm({
    resolver: zodResolver(sendMessageSchema),
    mode: "onSubmit", // Runs validation when the form is submitted
    reValidateMode: "onBlur", // Re-validates an invalid field when it loses focus
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const messageValue = watch("message", "");

  const handleSendMessage = async (data) => {
    setIsSendingMessage(true);
    try {
      await sendContactMessage(data);
      console.log("Message sent successfully!");
      reset();
      setShowSuccessToast(true);
      setTimeout(() => {
        setShowSuccessToast(false);
      }, 3000);
    } catch (error) {
      console.error("Contact form error:", error);
    } finally {
      setIsSendingMessage(false);
    }
  };

  return (
    <div className="contact-form-section">
      <div className="container">
        <div className="row g-5">
          {/* CONTACT FORM -------------------------------------------- */}
          <div className="col-lg-7 order-2 order-lg-1">
            <div className="contact-form-card">
              <h2>{t("contact.form.heading.title")}</h2>
              <p className="contact-subtitle">
                {t("contact.form.heading.description")}
              </p>
              <form
                onSubmit={handleSubmit(handleSendMessage)}
                autoComplete="off"
              >
                {/* Entering a Name and an Email. */}

                <div className="row g-3 mb-3">
                  {/* Name */}
                  <div className="col-md-6">
                    <div className="input-wrapper">
                      <FiUser size={18} />
                      <input
                        id="name"
                        type="text"
                        className={`form-control ${errors.name ? "is-invalid" : ""}`}
                        placeholder={t("contact.form.fields.name")}
                        {...register("name", {
                          onChange: () => {
                            clearErrors("name");
                          },
                        })}
                      />
                    </div>
                    {/* Name Error */}
                    {errors.name && (
                      <div className="invalid-feedback">
                        {errors.name.message}
                      </div>
                    )}
                  </div>

                  {/* Email */}
                  <div className="col-md-6">
                    <div className="input-wrapper">
                      <FiMail size={18} />
                      <input
                        type="email"
                        className={`form-control ${errors.email ? "is-invalid" : ""}`}
                        placeholder={t("contact.form.fields.email")}
                        {...register("email", {
                          onChange: () => {
                            clearErrors("email");
                          },
                        })}
                      />
                    </div>
                    {/* Email Error */}
                    {errors.email && (
                      <div className="invalid-feedback">
                        {errors.email.message}
                      </div>
                    )}
                  </div>
                </div>

                {/* Entering a Subject */}
                <div className="mb-3">
                  <div className="input-wrapper">
                    <FiFileText size={18} />
                    <input
                      type="text"
                      className={`form-control ${errors.subject ? "is-invalid" : ""}`}
                      placeholder={t("contact.form.fields.subject")}
                      {...register("subject", {
                        onChange: () => {
                          clearErrors("subject");
                        },
                      })}
                    />
                  </div>
                  {/* Subject Error */}
                  {errors.subject && (
                    <div className="invalid-feedback">
                      {errors.subject.message}
                    </div>
                  )}
                </div>

                {/* Entering a Message */}
                <div className="message-wrapper mb-2">
                  <div className="message-input">
                    <FiMessageSquare size={18} />
                    <textarea
                      className={`form-control ${errors.message ? "is-invalid" : ""}`}
                      placeholder={t("contact.form.fields.message")}
                      maxLength="500"
                      {...register("message", {
                        onChange: () => {
                          clearErrors("message");
                        },
                      })}
                    />

                    {/* Success Toast */}
                    {showSuccessToast && (
                      <div className="contact-success-toast">
                        <FiCheckCircle size={20} />
                        <div>
                          <strong>{t("contact.form.success.title")}</strong>
                          <p> {t("contact.form.success.description")}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Subject Error */}
                  <div className="d-flex justify-content-between align-items-between w-100">
                    {errors.message ? (
                      <div className="invalid-feedback">
                        {errors.message.message}
                      </div>
                    ) : (
                      <div></div>
                    )}

                    <span className="character-count">
                      {messageValue.length}/500
                    </span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="contact-send-btn"
                  disabled={isSendingMessage}
                >
                  <FiSend />
                  {isSendingMessage
                    ? t("contact.form.submit.sending")
                    : t("contact.form.submit.send")}
                </button>
              </form>
            </div>
          </div>

          {/* CONTACT INFORMATION ------------------------------------- */}
          <div className="col-lg-5 order-1 order-lg-2">
            <div className="contact-info-card">
              <h2>{t("contact.form.contactInfo.title")}</h2>
              <p className="contact-subtitle">
                {t("contact.form.contactInfo.description")}
              </p>

              {/* Email */}
              <a
                href="mailto:sepideh.golshani@gmail.com"
                className="contact-item"
              >
                <div className="contact-icon email-icon">
                  <FiMail size={22} />
                </div>
                <div className="contact-details">
                  <h4>{t("contact.form.contactInfo.email")}</h4>
                  <p>sepideh.golshani@gmail.com</p>
                </div>
                <FiArrowRight size={20} className="arrow-icon" />
              </a>

              {/* Linkdin */}
              <a
                href="https://www.linkedin.com/in/sepideh-golshani-3371a6417/"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-icon linkedin-icon">
                  <FiLinkedin size={22} />
                </div>
                <div className="contact-details">
                  <h4>LinkedIn</h4>
                  <p>linkedin.com</p>
                </div>
                <FiArrowRight size={20} className="arrow-icon" />
              </a>

              {/* Github */}
              <a
                href="https://github.com/sepidehgolshani"
                target="_blank"
                rel="noreferrer"
                className="contact-item"
              >
                <div className="contact-icon github-icon">
                  <FiGithub size={22} />
                </div>
                <div className="contact-details">
                  <h4>GitHub</h4>
                  <p>github.com</p>
                </div>
                <FiArrowRight size={20} className="arrow-icon" />
              </a>

              {/* Location */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Istanbul%2CTurkey"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item location-link"
              >
                <div className="contact-icon location-icon">
                  <FiMapPin size={22} />
                </div>

                <div className="contact-details">
                  <h4>{t("contact.form.contactInfo.location")}</h4>
                  <p>{t("contact.form.contactInfo.locationValue")}</p>
                </div>

                <FiArrowRight size={20} className="arrow-icon" />
              </a>

              <hr />

              {/* Availablity */}
              <div className="availability-box">
                <div className="availability-icon">
                  <FiCheckCircle size={16} />
                </div>
                <div>
                  <h4>{t("contact.form.availability.title")}</h4>
                  <p>{t("contact.form.availability.description")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
