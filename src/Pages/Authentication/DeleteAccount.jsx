import { useTranslation } from "react-i18next";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { verifyPassword, deleteAccount } from "../../Services/authentication";
import { useAuthentication } from "../../Context/AuthenticationContext";

import { FaUserTimes } from "react-icons/fa";

import { IoChevronBack } from "react-icons/io5";

import "../../Styles/Authentication/authentication.css";

export const DeleteAccount = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signOut } = useAuthentication();

  // VALIDATION ************************************************************
  const deleteAccountSchema = z.object({
    password: z.string().min(1, t("auth.deleteAccount.passwordRequired")),
  });
  // **********************************************************************

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm({
    resolver: zodResolver(deleteAccountSchema),
    mode: "onSubmit",
    reValidateMode: "onBlur",
    defaultValues: {
      password: "",
    },
  });

  //  Handle Delete Account **********************************************
  const handleDeleteAccount = async (data) => {
    setIsLoading(true);
    clearErrors("password");

    try {
      await verifyPassword(data.password); // Verify password
      await deleteAccount(); // Delete account from Supabase
      await signOut(); // Clear local session

      setShowModal(true); // Show success message

      // Redirect
      setTimeout(() => {
        navigate("/signIn");
      }, 3000);
    } catch (error) {
      console.error("Delete account error:", error);

      setError("password", {
        type: "manual",
        message:
          error.message === "Incorrect password."
            ? t("auth.deleteAccount.incorrectPassword")
            : t("auth.deleteAccount.deleteError"),
      });
    } finally {
      setIsLoading(false);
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
            <FaUserTimes />
          </div>

          <h3>{t("auth.deleteAccount.title")}</h3>
          <p>{t("auth.deleteAccount.description")}</p>

          <form onSubmit={handleSubmit(handleDeleteAccount)}>
            <div className="form-floating">
              {/* Password */}
              <input
                id="password"
                type="password"
                className={`form-control custom-input ${errors.password ? "is-invalid" : ""}`}
                placeholder={t("auth.deleteAccount.password")}
                {...register("password", {
                  onChange: () => clearErrors("password"),
                })}
              ></input>
              <label htmlFor="password">
                {" "}
                {t("auth.deleteAccount.password")}
              </label>

              {/* Password Error */}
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
                ? t("auth.deleteAccount.deleting")
                : t("auth.deleteAccount.deleteButton")}
            </button>

            <button
              type="button"
              className="btn gray-btn auth-btn "
              onClick={() => {
                navigate("/profile");
              }}
            >
              {t("auth.deleteAccount.cancel")}
            </button>

            {/* MODAL */}
            {showModal && (
              <div className="success-modal-overlay">
                <div className="success-modal">
                  <h5>{t("auth.deleteAccount.successTitle")}</h5>
                  <p>{t("auth.deleteAccount.successMessage")}</p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
