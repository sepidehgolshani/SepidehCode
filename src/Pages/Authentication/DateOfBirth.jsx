import { useTranslation } from "react-i18next";

import { FiCalendar } from "react-icons/fi";

import "../../Styles/Authentication/authentication.css"; // Imports shared authentication styles

// Month names used to populate the month selector
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const DateOfBirth = ({ register, errors, day, month, year }) => {
  const { t } = useTranslation();

  // Gets the current date to restrict future birth dates
  const today = new Date();

  const currentYear = today.getFullYear(); // Current year
  const currentMonth = today.getMonth() + 1; // Current month (1–12)
  const currentDay = today.getDate(); // Current day of the month

  // Generates years from the current year back to 1876
  const years = Array.from(
    { length: currentYear - 1876 + 1 },
    (_, index) => currentYear - index,
  );

  // Prevents selecting future months when the current year is selected
  const availableMonths =
    Number(year) === currentYear ? months.slice(0, currentMonth) : months;

  // Calculates the number of days in the selected month
  const daysInMonth =
    month && year ? new Date(Number(year), Number(month), 0).getDate() : 31;

  // Prevents selecting future days in the current month
  const maxDays =
    Number(year) === currentYear && Number(month) === currentMonth
      ? currentDay
      : daysInMonth;

  return (
    <div className="mb-2">
      <div className="custom-input-label d-flex align-items-center">
        <span>{t("auth.signUp.dateOfBirth.title")}</span>
        <FiCalendar className="ms-1" />
      </div>

      <div className="row g-2">
        {/* Day selector */}
        <div className="col">
          <div className="custom-select-floating">
            <select
              id="day"
              className={`form-select custom-select ${
                errors.day ? "is-invalid" : ""
              }`}
              {...register("day")} // Registers the field with React Hook Form
            >
              <option value="" disabled></option>

              {/* Generates valid days dynamically */}
              {Array.from({ length: maxDays }, (_, index) => index + 1).map(
                (day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ),
              )}
            </select>
            <label htmlFor="day"> {t("auth.signUp.dateOfBirth.day")}</label>
          </div>
        </div>
        {/* Month selector */}
        <div className="col">
          <div className="custom-select-floating">
            <select
              id="month"
              className={`form-select custom-select ${
                errors.month ? "is-invalid" : ""
              }`}
              {...register("month")} // Registers the field with React Hook Form
            >
              <option value="" disabled></option>

              {/* Generates only currently available months */}
              {availableMonths.map((month, index) => (
                <option key={index + 1} value={index + 1}>
                  {month}
                </option>
              ))}
            </select>
            <label htmlFor="month">{t("auth.signUp.dateOfBirth.month")}</label>
          </div>
        </div>
        {/* Year selector */}
        <div className="col">
          <div className="custom-select-floating">
            <select
              id="year"
              className={`form-select custom-select ${
                errors.year ? "is-invalid" : ""
              }`}
              {...register("year")} // Registers the field with React Hook Form
            >
              <option value="" disabled></option>

              {/* Generates the available birth years */}
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <label htmlFor="year" className="form-label">
              {t("auth.signUp.dateOfBirth.year")}
            </label>
          </div>
        </div>
        {/* Displays the date-of-birth validation error */}
        {errors.dayOfBirth && (
          <div className="invalid-feedback ">{errors.dayOfBirth.message}</div>
        )}
      </div>
    </div>
  );
};
