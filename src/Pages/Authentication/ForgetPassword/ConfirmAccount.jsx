import { useTranslation } from "react-i18next";

import { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { verifyResetCode } from "../../../Services/authentication";
import { sendResetCode } from "../../../Services/authentication";

import { IoChevronBack } from "react-icons/io5";
import { FaEnvelope, FaCheckCircle } from "react-icons/fa";

import OtpInput from "react-otp-input"; //npm install react-otp-input

import "../../../Styles/Authentication/authentication.css";

export const ConfirmAccount = () => {
  const { t } = useTranslation();

  const [isLoading, setIsLoading] = useState(false);

  const [otp, setOtp] = useState("");

  const [resendTimer, setResendTimer] = useState(0);
  const [isResendPending, setIsResendPending] = useState(false); // Tracks whether a resend request is waiting for the countdown to finish
  const [isResending, setIsResending] = useState(false); // Tracks whether a new verification code is being sent

  const [showToast, setShowToast] = useState(false);

  const navigate = useNavigate();
  const location = useLocation(); // Gets the current location object

  const email = location.state?.email; // get the email from the navigation state (previous page)

  // VALIDATION ***********************************************************
  const confirmAccountSchema = z.object({
    passCode: z
      .string()
      .length(6, t("auth.confirmAccount.validation.codeLength"))
      .regex(/^\d{6}$/, t("auth.confirmAccount.validation.codeNumbersOnly")),
  });
  // **********************************************************************

  const {
    handleSubmit,
    formState: { errors },
    setError,
    clearErrors,
    setValue,
  } = useForm({
    resolver: zodResolver(confirmAccountSchema),
    mode: "onSubmit", // Runs validation when the form is submitted
    reValidateMode: "onBlur", // Re-validates the field when the user leaves it
    defaultValues: {
      passCode: "",
    },
  });

  // HANDLE RESET PASS CODE VERIFICATION *********************************
  const handleVerifyResetCode = async (data) => {
    setIsLoading(true);

    try {
      if (!email) {
        navigate("/forget-password"); // Redirects back if no email was provided
        return;
      }
      await verifyResetCode(email, data.passCode); // Verifies the code for the given email
      navigate("/new-password", {
        state: {
          email, // Passes the verified email to the new-password page
        },
      });
    } catch (error) {
      setError("passCode", {
        type: "manual",
        message: t("auth.confirmAccount.validation.incorrectOrExpired"),
      });
    } finally {
      setIsLoading(false);
    }
  };

  // HANDLE RESEND PASS CODE ********************************************
  const handleResendPassCode = useCallback(async () => {
    if (!email) {
      navigate("/forget-password");
      return;
    }

    setIsResending(true);

    try {
      await sendResetCode(email);

      clearErrors("passCode");

      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
      }, 4000);
    } catch (error) {
      console.log("Resend code error:", error);
      setResendTimer(0);
    } finally {
      setIsResending(false);
    }
  }, [email, navigate, clearErrors]);

  // Resend Timer Life Time *********************************************
  useEffect(() => {
    if (resendTimer <= 0) return; // Stops the timer when it reaches zero

    const timer = setInterval(() => {
      setResendTimer((prev) => prev - 1); // Decreases the timer every second
    }, 1000); // Runs the callback every 1 second

    return () => clearInterval(timer); // Cleans up the interval to prevent multiple timers
  }, [resendTimer]); // Re-runs the effect whenever the timer value changes

  // TRIGGER PENDING RESEND *********************************************
  useEffect(() => {
    if (resendTimer !== 0 || !isResendPending) return;

    setIsResendPending(false);
    handleResendPassCode();
  }, [resendTimer, isResendPending, handleResendPassCode]);

  // HANDLE RESEND CLICK *************************************************
  const handleResendClick = () => {
    if (!email || resendTimer > 0 || isResending || isResendPending) {
      return; // Prevents invalid, duplicate, or premature resend requests
    }

    setResendTimer(60); // Starts a 60-second countdown before resending
    setIsResendPending(true); // Schedules the resend request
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
            <FaEnvelope />
            <FaCheckCircle className="form-check-icon" />
          </div>

          <h3>{t("auth.confirmAccount.form.title")}</h3>
          <p>{t("auth.confirmAccount.form.description")}</p>

          <form
            style={{ position: "relative" }} // because of toast we gave relative position to the form
            onSubmit={handleSubmit(handleVerifyResetCode)}
          >
            {/* OTP (One-Time Password) Input */}
            <div className="otp-wrapper">
              <OtpInput
                value={otp}
                onChange={(value) => {
                  setOtp(value);
                  setValue("passCode", value);
                  clearErrors("passCode");
                }}
                numInputs={6}
                inputType="tel"
                shouldAutoFocus
                containerStyle="otp-container"
                inputStyle="otp-input"
                renderInput={(props) => <input {...props} />}
              />

              {errors.passCode && (
                <div className="invalid-feedback">
                  {errors.passCode.message}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn custom-btn auth-btn"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                    aria-hidden="true"
                  ></span>{" "}
                  {t("auth.confirmAccount.form.loading")}
                </>
              ) : (
                t("auth.confirmAccount.form.continue")
              )}
            </button>

            {/* Resend Passcode Button */}
            <button
              type="button"
              className="btn auth-btn gray-btn"
              onClick={handleResendClick}
              disabled={resendTimer > 0 || isResending}
            >
              {isResending
                ? t("auth.confirmAccount.form.sendingCode")
                : resendTimer > 0
                  ? t("auth.confirmAccount.form.resendCountdown", {
                      seconds: resendTimer,
                    })
                  : t("auth.confirmAccount.form.didNotReceiveCode")}
            </button>

            {/* passCode Toast */}
            {showToast && (
              <div className="custom-toast" role="alert">
                <div className="toast-content">
                  <FaCheckCircle className="toast-icon" />
                  <strong className="toast-title">
                    {t("auth.confirmAccount.toast.title")}
                  </strong>
                  <p className="toast-text">
                    {t("auth.confirmAccount.toast.message")}
                  </p>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
