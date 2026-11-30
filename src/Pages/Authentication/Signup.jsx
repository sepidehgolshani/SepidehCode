import { useTranslation } from "react-i18next";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiUser,
  FiMail,
  FiUsers,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import { FaUserCheck } from "react-icons/fa";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { signUpUser } from "../../Services/authentication";

import { DateOfBirth } from "./DateOfBirth";

import { IoChevronBack } from "react-icons/io5";

import "../../Styles/Authentication/sign-up.css";
import "../../Styles/Authentication/authentication.css";

import { SignupHeader } from "./SignupHeader";

//*****************************************************************************
// SIGN UP ********************************************************************
export const Signup = () => {
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

  // VALIDATION ****************************************************************
  // for validation => npm install react-hook-form@7 zod@3 @hookform/resolvers@3
  // 1- Validation schema (for Validation) =>
  const registerSchema = z
    .object({
      firstName: z
        .string()
        .min(2, t("auth.signUp.validation.firstNameRequired"))
        .max(30, t("auth.signUp.validation.firstNameTooLong")),
      lastName: z
        .string()
        .min(2, t("auth.signUp.validation.lastNameRequired"))
        .max(30, t("auth.signUp.validation.lastNameTooLong")),
      day: z.string().min(1, ""),
      month: z.string().min(1, ""),
      year: z.string().min(1, ""),
      gender: z.string().min(1, t("auth.signUp.validation.genderRequired")),
      email: z
        .string()
        .min(1, t("auth.signUp.validation.emailRequired"))
        .email(t("auth.signUp.validation.invalidEmail")),
      password: z
        .string()
        .min(6, t("auth.signUp.validation.passwordMinLength"))
        .regex(/[0-9]/, t("auth.signUp.validation.passwordNumber"))
        .regex(/[A-Z]/, t("auth.signUp.validation.passwordUppercase"))
        .regex(/[^A-Za-z0-9]/, t("auth.signUp.validation.passwordSpecial")),
      confirmPassword: z
        .string()
        .min(6, t("auth.signUp.validation.confirmPasswordRequired")),
    })
    .refine((data) => data.day && data.month && data.year, {
      message: t("auth.signUp.validation.dateOfBirthRequired"),
      path: ["dayOfBirth"],
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("auth.signUp.validation.passwordMismatch"),
      path: ["confirmPassword"],
    });
  // refine => apply a custom validation rule to the form
  // message => define the error message
  // path => which field should receive the error

  // 2- useForm (for Validation)
  const {
    register, // connect inputs to the form
    handleSubmit, // handle for submission
    formState: { errors }, // form errors
    watch, // watch input values
    setError, // set an error manually
    clearErrors, // clear form errors
  } = useForm({
    // useForm => react hook form
    resolver: zodResolver(registerSchema), // connects those rules to React hook form
    defaultValues: {
      firstName: "",
      lastName: "",
      day: "",
      month: "",
      year: "",
      gender: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  // watch => read and watch the current value of registered value in the form fields
  // we can watch all the field in the registerSchema but we needed the below variables now
  const day = watch("day");
  const month = watch("month");
  const year = watch("year");
  const password = watch("password");
  const confirmPassword = watch("confirmPassword");

  // clear dayofbirth error if all fields are selected **************************
  useEffect(() => {
    if (day && month && year) {
      clearErrors("dayOfBirth");
    }
  }, [day, month, year, clearErrors]);

  // Check if passwords match and there is no password error *******************
  const passwordsMatch =
    password &&
    confirmPassword &&
    password === confirmPassword &&
    !errors.password;

  // STRONG PASSWORD DEFINITION *************************************************
  const isStrongPassword =
    password &&
    password.length >= 9 &&
    /[0-9]/.test(password) &&
    /[A-Z]/.test(password) &&
    /[^A-Za-z0-9]/.test(password);

  // SIGNUP Function ************************************************************
  const handleSignUp = async (data) => {
    setIsLoading(true);

    try {
      await signUpUser(data); // auth.js
      // Show success modal
      setShowModal(true);
      // After 3 seconds, close modal and go to main page
      setTimeout(() => {
        setShowModal(false);
        navigate("/");
      }, 3000);
    } catch (error) {
      if (error.message === "User already registered" || error.status === 422) {
        setError("email", {
          type: "manual", // we made it manually
          message: t("auth.signUp.validation.emailAlreadyRegistered"),
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signup-section">
      <div className="container-fluid ps-0">
        <div className="row">
          {/* LEFT SIDE in ANOTHER COMPONENT */}
          <div className="col-lg-6 order-2 order-lg-1 pe-0">
            <SignupHeader />
          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-6 order-1 order-lg-2 d-flex justify-content-center pe-0">
            <div className="signup-form-wrapper">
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

              <h3 className="signup-form-title">
                {t("auth.signUp.form.title")}
              </h3>
              <p className="signup-form-text">
                {t("auth.signUp.form.description")}
              </p>
              {/* FORM */}
              <form onSubmit={handleSubmit(handleSignUp)} autoComplete="off">
                {/* Name and Surname */}
                <div className="mb-2">
                  <div className="custom-input-label d-flex align-items-center">
                    {t("auth.signUp.form.name")}
                  </div>
                  <div className="row g-2">
                    {/* Name */}
                    <div className="col-12 col-sm-6">
                      <div className="input-icon-wrapper">
                        <FiUser className="input-icon" />
                        <input
                          id="firstName"
                          type="text"
                          className={`form-control custom-input ${
                            errors.firstName ? "is-invalid" : ""
                          }`}
                          placeholder={t(
                            "auth.signUp.form.firstNamePlaceholder",
                          )}
                          {...register("firstName")}
                        />
                      </div>
                      {/* Name Error */}
                      {errors.firstName && (
                        <div className="invalid-feedback">
                          {errors.firstName.message}
                        </div>
                      )}
                    </div>

                    {/* Surname */}
                    <div className="col-12 col-sm-6">
                      <div className="input-icon-wrapper">
                        <FiUser className="input-icon" />
                        <input
                          id="lastName"
                          className={`form-control custom-input ${errors.lastName ? "is-invalid" : ""}`}
                          type="text"
                          placeholder={t(
                            "auth.signUp.form.lastNamePlaceholder",
                          )}
                          {...register("lastName")}
                        />
                      </div>
                      {/* Surname Error */}
                      {errors.lastName && (
                        <div className="invalid-feedback">
                          {errors.lastName.message}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Date of Birth */}
                <DateOfBirth
                  register={register}
                  errors={errors}
                  day={day}
                  month={month}
                  year={year}
                />

                {/* Gender */}
                <div className="mb-2">
                  <label htmlFor="gender" className="custom-input-label">
                    {t("auth.signUp.form.gender")}
                  </label>
                  <div className="select-icon-wrapper">
                    <FiUsers className="select-icon" />
                    <select
                      id="gender"
                      className={`form-select custom-select ${
                        errors.gender ? "is-invalid" : ""
                      }`}
                      {...register("gender")}
                    >
                      <option value="" disabled></option>
                      <option value="male">{t("auth.signUp.form.male")}</option>
                      <option value="female">
                        {t("auth.signUp.form.female")}
                      </option>
                      <option value="not_specified">
                        {t("auth.signUp.form.notSpecified")}
                      </option>
                    </select>
                  </div>

                  {/* Gender Error */}
                  {errors.gender && (
                    <div className="invalid-feedback">
                      {errors.gender.message}
                    </div>
                  )}
                </div>

                {/* Email */}
                <div className="mb-2">
                  <label htmlFor="email" className="custom-input-label">
                    {t("auth.signUp.form.email")}
                  </label>
                  <div className="input-icon-wrapper">
                    <FiMail className="input-icon" />
                    <input
                      id="email"
                      type="email"
                      className={`form-control custom-input ${
                        errors.email ? "is-invalid" : ""
                      }`}
                      placeholder={t("auth.signUp.form.email")}
                      {...register("email")}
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
                    {t("auth.signUp.form.password")}
                  </label>
                  <div className="input-icon-wrapper">
                    <FiLock className="input-icon" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      className={`form-control custom-input ${
                        errors.password ? "is-invalid" : ""
                      }`}
                      placeholder={t("auth.signUp.form.password")}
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

                  {/* Strong Password */}
                  {isStrongPassword && (
                    <div className="text-success small mt-1">
                      {t("auth.signUp.form.passwordStrong")}
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="mb-2">
                  <label htmlFor="password" className="custom-input-label">
                    {t("auth.signUp.form.confirmPassword")}
                  </label>
                  <div className="input-icon-wrapper">
                    <FiLock className="input-icon" />
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      className={`form-control custom-input ${
                        errors.confirmPassword
                          ? "is-invalid"
                          : passwordsMatch
                            ? "is-valid"
                            : ""
                      }`}
                      placeholder={t(
                        "auth.signUp.form.confirmPasswordPlaceholder",
                      )}
                      {...register("confirmPassword", {
                        onChange: () => clearErrors("confirmPassword"),
                      })}
                    />
                    {!passwordsMatch && (
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                      >
                        {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                      </button>
                    )}
                  </div>

                  {/* Error */}
                  {errors.confirmPassword && (
                    <div className="invalid-feedback">
                      {errors.confirmPassword.message}
                    </div>
                  )}

                  {/* Passwords Match */}
                  {passwordsMatch && (
                    <div className="text-success small mt-1">
                      {t("auth.signUp.form.passwordsMatch")}
                    </div>
                  )}
                </div>

                {/* Submit Button*/}
                <button
                  type="submit"
                  className="btn signup-btn auth-btn"
                  disabled={isLoading}
                >
                  {isLoading
                    ? t("auth.signUp.form.creatingAccount")
                    : t("auth.signUp.form.submit")}
                </button>

                {/* I already have account */}
                <button
                  type="button"
                  className="btn gray-btn auth-btn "
                  onClick={() => navigate("/signIn")}
                >
                  {t("auth.signUp.form.alreadyHaveAccount")}
                </button>
              </form>

              {/* Sign Up Modal */}
              {showModal && (
                <div className="success-modal-overlay">
                  <div className="success-modal">
                    <div className="modal-icon-wrapper">
                      <FaUserCheck className="modal-check-icon" />
                    </div>
                    <h3>{t("auth.signUp.modal.title")}</h3>
                    <p>{t("auth.signUp.modal.message")}</p>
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
