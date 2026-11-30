import { useTranslation } from "react-i18next";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { FaCheckCircle } from "react-icons/fa";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { signInUser } from "../../Services/authentication";

import developerImage from "../../Assets/Images/signIn-developer.png";

import "../../Styles/Authentication/authentication.css";
import "../../Styles/Authentication/sign-in.css";

// SIGN IN **************************************************************
export const Signin = () => {
  const { t } = useTranslation();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState(""); // custom Error ("Invalid email or password")
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  // VALIDATION ************************************************************
  const signInSchema = z.object({
    email: z
      .string()
      .min(1, t("auth.signIn.validation.emailRequired"))
      .email(t("auth.signIn.validation.invalidEmail")),
    password: z.string().min(1, t("auth.signIn.validation.passwordRequired")),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
  } = useForm({
    resolver: zodResolver(signInSchema),
    mode: "onSubmit", // Runs validation when the form is submitted
    reValidateMode: "onBlur", // Re-validates an invalid field when it loses focus
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // SIGN In Function ***************************************************
  const handleSignIn = async (data) => {
    setAuthError("");
    setLoading(true);

    try {
      await signInUser(data); // auth.js
      console.log("You are logged in");
      setShowModal(true);
      // After 3 seconds, close modal and go to main page
      setTimeout(() => {
        setShowModal(false);
        navigate("/");
      }, 2500);
    } catch (error) {
      setAuthError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-cover">
      <div className="signIn-section ">
        <div className="container">
          <div className="row d-flex justify-content-center">
            {/* LEFT SIDE */}
            <div className="col-lg-6 signIn-left-content order-2 order-lg-1">
              <p className="signIn-developer-label">
                {" "}
                {t("auth.signIn.hero.label")}
              </p>
              <h1 className="signIn-developer-title">
                {t("auth.signIn.hero.learn")}
                <br className="d-none d-lg-block" />{" "}
                {t("auth.signIn.hero.build")}
                <br />
                <span>{t("auth.signIn.hero.grow")}</span>
              </h1>
              <p className="signIn-developer-text">
                {t("auth.signIn.hero.description")}
              </p>
              <img
                className="signIn-developer-image"
                src={developerImage}
                alt="developerImage"
              />
            </div>

            {/* Right side */}
            <div
              className={`col-lg-6 signIn-right-content ${
                Object.keys(errors).length > 0 || authError
                  ? "has-error"
                  : "no-error"
              } order-1 order-lg-2`}
            >
              <div className="signIn-card">
                <h3 className="signIn-title"> {t("auth.signIn.form.title")}</h3>
                <p className="signIn-text">
                  {t("auth.signIn.form.description")}
                </p>
                {/* FORM */}
                <form onSubmit={handleSubmit(handleSignIn)} autoComplete="off">
                  {/* Email */}
                  <div className="mb-2">
                    <label htmlFor="email" className="custom-input-label">
                      {t("auth.signIn.form.email")}
                    </label>
                    <div className="input-icon-wrapper">
                      <FiMail className="input-icon" />
                      <input
                        id="email"
                        type="email"
                        className={`form-control custom-input ${errors.email ? "is-invalid" : ""}`}
                        placeholder={t("auth.signIn.form.emailPlaceholder")}
                        {...register("email", {
                          onChange: () => {
                            clearErrors(["email", "password"]);
                            setAuthError("");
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

                  {/* Password */}
                  <div className="mb-2">
                    <label htmlFor="password" className="custom-input-label">
                      {t("auth.signIn.form.password")}
                    </label>
                    <div className="input-icon-wrapper">
                      <FiLock className="input-icon" />
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        className={`form-control custom-input ${errors.password ? "is-invalid" : ""}`}
                        placeholder={t("auth.signIn.form.passwordPlaceholder")}
                        {...register("password", {
                          onChange: () => {
                            clearErrors("password");
                            setAuthError("");
                          },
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

                    {/* Password Error */}
                    {errors.password && (
                      <div className="invalid-feedback">
                        {errors.password.message}
                      </div>
                    )}

                    {/* Supbase Error! For Authentication Error*/}
                    {authError && (
                      <div className="text-danger small mt-1 ms-1">
                        {t("auth.signIn.validation.authError")}
                      </div>
                    )}
                  </div>

                  {/* log in Button */}
                  <button
                    type="submit"
                    className="btn auth-btn login-btn"
                    disabled={loading}
                  >
                    {loading
                      ? t("auth.signIn.form.loggingIn")
                      : t("auth.signIn.form.logIn")}
                  </button>

                  {/* Forget Password Button */}
                  <button
                    type="button"
                    className="btn auth-btn forget-pass-btn"
                    onClick={() => navigate("/forget-password")}
                  >
                    {t("auth.signIn.form.forgotPassword")}
                  </button>

                  {/* Create New Account Button */}
                  <button
                    type="button"
                    className="btn auth-btn new-acc-btn"
                    onClick={() => navigate("/signUp")}
                  >
                    {t("auth.signIn.form.createAccount")}
                  </button>
                </form>
              </div>

              {/* Sign In Modal */}
              {showModal && (
                <div className="success-modal-overlay">
                  <div className="success-modal">
                    <div className="modal-icon-wrapper">
                      <FaCheckCircle className="modal-check-icon" />
                    </div>
                    <h3 className="me-auto"> {t("auth.signIn.modal.title")}</h3>
                    <p>
                      {t("auth.signIn.modal.message")}
                      <br /> {t("auth.signIn.modal.description")}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
