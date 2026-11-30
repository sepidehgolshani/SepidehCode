import { useTranslation } from "react-i18next";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { updatePassword } from "../../../Services/authentication";

import { FaCheckCircle } from "react-icons/fa";
import { FiLock, FiEye, FiEyeOff } from "react-icons/fi";

import { IoChevronBack } from "react-icons/io5";

import "../../../Styles/Authentication/authentication.css";

export const NewPassword = () => {
  const { t } = useTranslation();

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  // VALIDATION ************************************************************
  const newPasswordSchema = z.object({
    password: z
      .string()
      .min(6, t("auth.newPassword.validation.passwordMinLength"))
      .regex(/[0-9]/, t("auth.newPassword.validation.passwordNumber"))
      .regex(/[A-Z]/, t("auth.newPassword.validation.passwordUppercase"))
      .regex(/[^A-Za-z0-9]/, t("auth.newPassword.validation.passwordSpecial")),
  });
  // **********************************************************************

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm({
    resolver: zodResolver(newPasswordSchema),
    mode: "onSubmit",
    reValidateMode: "onBlur",
    defaultValues: {
      password: "",
    },
  });

  // Handle Update Password ******************************************************
  const handleUpdatePassword = async (data) => {
    setIsLoading(true);

    try {
      await updatePassword(data.password);
      console.log("New Password is Created");

      setShowModal(true);

      setTimeout(() => {
        setShowModal(false);
        navigate("/signIn");
      }, 3000);
    } catch (error) {
      console.log("Password update error:", error);

      if (
        error.message ===
        "New password should be different from the old password."
      ) {
        setError("password", {
          type: "manual",
          message: t("auth.newPassword.validation.sameAsOldPassword"),
        });
      } else {
        setError("password", {
          type: "manual",
          message: t("auth.newPassword.validation.updateFailed"),
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-layout new-password-section">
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
            <FiLock />
          </div>

          <h3>{t("auth.newPassword.form.title")}</h3>
          <p>{t("auth.newPassword.form.description")}</p>

          <form
            onSubmit={handleSubmit(handleUpdatePassword)}
            style={{ position: "relative" }}
          >
            <div className="">
              <label htmlFor="password" className="custom-input-label">
                {t("auth.newPassword.form.password")}
              </label>
              <div className="input-icon-wrapper">
                <FiLock className="input-icon" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  className={`form-control custom-input ${
                    errors.password ? "is-invalid" : ""
                  }`}
                  placeholder={t("auth.newPassword.form.password")}
                  autoComplete="off"
                  {...register("password", {
                    onChange: () =>
                      clearErrors(["password", "confirmPassword"]),
                  })}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              {/* Error */}
              {errors.password && (
                <div className="invalid-feedback">
                  {errors.password.message}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn custom-btn auth-btn"
              disabled={isLoading}
            >
              {isLoading
                ? t("auth.newPassword.form.creatingPassword")
                : t("auth.newPassword.form.resetPassword")}
            </button>

            {/* MODAL */}
            {showModal && (
              <div className="success-modal-overlay">
                <div className="success-modal">
                  <div className="modal-icon-wrapper">
                    <FaCheckCircle className="modal-check-icon" />
                  </div>
                  <h3>
                    {t("auth.newPassword.modal.titleLine1")}
                    <br />
                    {t("auth.newPassword.modal.titleLine2")}
                  </h3>
                  <p>{t("auth.newPassword.modal.description")}</p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
