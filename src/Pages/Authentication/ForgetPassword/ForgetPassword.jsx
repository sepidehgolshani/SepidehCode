import { useTranslation } from "react-i18next";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { sendResetCode } from "../../../Services/authentication";

import { IoChevronBack } from "react-icons/io5";
import { FiMail } from "react-icons/fi";

import "../../../Styles/Authentication/authentication.css";

export const ForgetPassword = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  // VALIDATION ************************************************************
  const forgetPasswordSchema = z.object({
    email: z
      .string()
      .min(1, t("auth.forgotPassword.validation.emailRequired"))
      .email(t("auth.forgotPassword.validation.invalidEmail")),
  });
  // **********************************************************************

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError, // to set a custom Error
    clearErrors,
  } = useForm({
    resolver: zodResolver(forgetPasswordSchema),
    mode: "onSubmit", // Runs validation when the form is submitted
    reValidateMode: "onBlur", // Re-validates the field when the user leaves it
    defaultValues: {
      email: "",
    },
  });

  //  Handle FORGET PASSWORD **********************************************
  const handleSendResetCode = async (data) => {
    setIsLoading(true); // Shows the loading state and disables the form

    try {
      await sendResetCode(data.email); // Sends the password reset code to the user's email

      navigate("/confirm-account", {
        state: {
          email: data.email, // Passes the email to the confirmation Account page
        },
      });
    } catch (error) {
      if (error.message?.includes("rate limit")) {
        setError("email", {
          type: "manual",
          message: t("auth.forgotPassword.validation.rateLimit"), // Handles rate-limit errors (Please wait before requesting another code.)
        });
      } else {
        setError("email", {
          type: "manual",
          message: t("auth.forgotPassword.validation.requestFailed"),
        });
      }
    } finally {
      setIsLoading(false); // Stops the loading state after the request completes
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">
        <div className="auth-form">
          {/* Back Button */}
          <button
            type="button"
            className="back-btn"
            onClick={() => {
              navigate(-1);
            }}
          >
            <IoChevronBack />
          </button>

          <div className="form-icon-wrapper">
            <FiMail />
          </div>

          <h3>{t("auth.forgotPassword.form.title")}</h3>
          <p>{t("auth.forgotPassword.form.description")}</p>

          <form onSubmit={handleSubmit(handleSendResetCode)}>
            <div className="form-floating">
              {/* Email */}
              <input
                id="email-fp"
                type="email"
                className={`form-control custom-input ${errors.email ? "is-invalid" : ""}`}
                placeholder={t("auth.forgotPassword.form.emailAddress")}
                {...register("email", {
                  onChange: () => clearErrors("email"),
                })}
              ></input>
              <label htmlFor="email-fp">
                {t("auth.forgotPassword.form.emailAddress")}
              </label>

              {/* Email Error */}
              {errors.email && (
                <div className="invalid-feedback">{errors.email.message}</div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn custom-btn auth-btn mt-2 mb-1"
              disabled={isLoading}
            >
              {isLoading
                ? t("auth.forgotPassword.form.sendingResetCode")
                : t("auth.forgotPassword.form.continue")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
