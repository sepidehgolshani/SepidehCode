import { useTranslation } from "react-i18next";

import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

import { FiSearch, FiUser, FiX, FiMenu, FiLogOut } from "react-icons/fi";
import { LuSun, LuMoon, LuCheck, LuChevronsUpDown } from "react-icons/lu";
import { SearchOverlay } from "./SearchOverlay";

import { useAuthentication } from "../Context/AuthenticationContext";

import logo from "../Assets/Logos/logo.png";
import "flag-icons/css/flag-icons.min.css";

import "../Styles/navbar.css";

export const Navbar = ({ isDarkMode, toggleTheme }) => {
  const [activeMenu, setActiveMenu] = useState(null);

  const [isSigningOut, setIsSigningOut] = useState(false);

  const location = useLocation();

  const navigate = useNavigate();

  const { user, isLoading, signOut } = useAuthentication();

  const { i18n, t } = useTranslation();
  
useEffect(() => {
  const lang = i18n.resolvedLanguage || "en"; // Get the active language.

  document.documentElement.lang = lang; // Update the HTML language.

  document.documentElement.dir = "ltr"; // Always keep the website layout LTR.
}, [i18n.resolvedLanguage]);

  const selectedLanguage = i18n.resolvedLanguage?.toUpperCase() || "EN";

  const handleLanguageChange = (language) => {
    const selectedLang = language.toLowerCase(); // Convert the selected language code to lowercase (EN → en).

    i18n.changeLanguage(selectedLang); // Change the website language using i18next.
    localStorage.setItem("language", selectedLang); // Save the selected language to keep it after refreshing the page.

    setActiveMenu(null); // Close the language dropdown menu.
  };

  // Close menu when the path changes
  useEffect(() => {
    setActiveMenu(null);
  }, [location.pathname]);

  // FLAGs
  const flags = {
    EN: { flag: "fi-gb" },
    FA: { flag: "fi-ir" },
    TR: { flag: "fi-tr" },
    RU: { flag: "fi-ru" },
  };

  // HANDLING SIGN OUT
  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
      setActiveMenu(null);
      navigate("/signIn");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <div className="navbar-wrapper">
      {/* ref={menuRef} means attach the ref to the nav element */}
      {/* MOBILE OVERLAY -------------------------------------- */}
      {activeMenu === "mobile" && (
        <div
          className="mobile-menu-overlay "
          onClick={() => setActiveMenu(null)}
        />
      )}

      <nav className="navbar custom-navbar navbar-expand-lg">
        {/* BRAND -------------------------------------- */}
        <div className="navbar-brand">
          <Link to="/">
            <img src={logo} className="navbar-logo" alt="SepidehCode logo" />
          </Link>
        </div>

        {/* NAVBAR MENU -------------------------------------- */}
        <div
          className={`collapse navbar-collapse ${activeMenu === "mobile" ? "show" : ""}`}
          id="navbarMenuContent"
        >
          {/* Close button X - mobile only -------------------------------------- */}
          <button
            className="navbar-icon ms-auto d-lg-none"
            onClick={() => setActiveMenu(null)}
            aria-label="Close menu"
          >
            <FiX />
          </button>

          {/* Home, About, Contact, FAQs, AI -------------------------------------- */}
          <ul className="navbar-nav d-flex flex-lg-row gap-lg-3 mx-lg-auto">
            <li className="nav-item nav-item-heading mt-2 mt-lg-0">
              <NavLink
                to="/"
                className="nav-link"
                onClick={() => setActiveMenu(null)}
              >
                {t("common.navbar.links.home")}
              </NavLink>
            </li>

            <li className="nav-item nav-item-heading">
              <NavLink
                to="/about"
                className="nav-link"
                onClick={() => setActiveMenu(null)}
              >
                {t("common.navbar.links.about")}
              </NavLink>
            </li>

            <li className="nav-item nav-item-heading">
              <NavLink
                to="/contact"
                className="nav-link"
                onClick={() => setActiveMenu(null)}
              >
                {t("common.navbar.links.contact")}
              </NavLink>
            </li>

            <li className="nav-item nav-item-heading">
              <NavLink
                to="/FAQs"
                className="nav-link"
                onClick={() => setActiveMenu(null)}
              >
                {t("common.navbar.links.faqs")}
              </NavLink>
            </li>

            <li className="nav-item nav-item-heading">
              <NavLink
                to="/AI"
                className="nav-link"
                onClick={() => setActiveMenu(null)}
              >
                {t("common.navbar.links.ai")}
              </NavLink>
            </li>

            {/* Sign Up, Sign In, Sign Out -------------------------------------- */}
            <li className="d-lg-none mt-5" style={{ marginLeft: "20px" }}>
              {!isLoading && !user ? (
                <>
                  <p className="mobile-menu-text">
                    {t("common.navbar.mobile.guestMessage")}
                  </p>

                  {/* Sign Up -------------------------------------- */}
                  <div className="mt-4">
                    <Link
                      className="btn btn-dark mobile-signup-btn"
                      to="/signUp"
                      onClick={() => setActiveMenu(null)}
                    >
                      {t("common.navbar.mobile.joinUs")}
                    </Link>

                    {/* Sign In -------------------------------------- */}
                    <Link
                      className="btn mobile-signin-btn"
                      to="/signIn"
                      onClick={() => setActiveMenu(null)}
                    >
                      {t("common.navbar.mobile.signIn")}
                    </Link>
                  </div>
                </>
              ) : !isLoading && user ? (
                <>
                  <p className="mobile-menu-text">
                    {t("common.navbar.mobile.memberMessage")}
                    <br />
                    {t("common.navbar.mobile.memberMessageSecond")}
                  </p>

                  {/* Log Out -------------------------------------- */}
                  <div className="mt-4">
                    <button
                      type="button"
                      className="btn btn-dark mobile-logout-btn"
                      onClick={handleSignOut}
                      disabled={isSigningOut}
                    >
                      <FiLogOut className="me-2" />
                      {isSigningOut
                        ? t("common.navbar.mobile.loggingOut")
                        : t("common.navbar.mobile.logout")}
                    </button>
                  </div>
                </>
              ) : null}
            </li>
          </ul>
        </div>

        {/* NAVBAR ICONs (search, user, hamburger) -------------------------------------- */}
        <div className="navbar-icons-list">
          {/* Search */}
          <button
            type="button"
            className="navbar-icon search-btn"
            onClick={() =>
              setActiveMenu(activeMenu === "search" ? null : "search")
            }
            aria-label="Search"
          >
            <FiSearch />
          </button>

          {/* USER BUTTON -------------------------------------- */}
          <button
            type="button"
            className="navbar-icon"
            aria-label="Profile"
            onClick={() => {
              setActiveMenu(null);
              if (user) {
                navigate("/profile");
              } else {
                navigate("/signIn");
              }
            }}
          >
            <FiUser />
          </button>

          {/* LANGUAGE DROPDOWN -------------------------------------- */}
          <div className="dropdown custom-dropdown">
            <button
              className="btn custom-dropdown-btn"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              aria-label="Choose language"
            >
              <span className={`fi ${flags[selectedLanguage].flag} me-1`} />
              <span>{selectedLanguage}</span>
              <LuChevronsUpDown className="custom-dropdown-chevron" />
            </button>

            <ul className="dropdown-menu custom-dropdown-menu">
              <li>
                <button
                  type="button"
                  className={`dropdown-item custom-dropdown-option ${
                    selectedLanguage === "EN" ? "selected" : ""
                  }`}
                  onClick={() => handleLanguageChange("EN")}
                >
                  <span className="fi fi-gb"></span>
                  <span>English</span>
                  {selectedLanguage === "EN" && (
                    <LuCheck className="custom-dropdown-check" />
                  )}
                </button>
              </li>

              <li>
                <button
                  type="button"
                  className={`dropdown-item custom-dropdown-option ${
                    selectedLanguage === "TR" ? "selected" : ""
                  }`}
                  onClick={() => handleLanguageChange("TR")}
                >
                  <span className="fi fi-tr"></span>
                  <span>Türkçe</span>
                  {selectedLanguage === "TR" && (
                    <LuCheck className="custom-dropdown-check" />
                  )}
                </button>
              </li>

              <li>
                <button
                  type="button"
                  className={`dropdown-item custom-dropdown-option ${
                    selectedLanguage === "FA" ? "selected" : ""
                  }`}
                  onClick={() => handleLanguageChange("FA")}
                >
                  <span className="fi fi-ir"></span>
                  <span>Persian</span>
                  {selectedLanguage === "FA" && (
                    <LuCheck className="custom-dropdown-check" />
                  )}
                </button>
              </li>

              <li>
                <button
                  type="button"
                  className={`dropdown-item custom-dropdown-option ${
                    selectedLanguage === "RU" ? "selected" : ""
                  }`}
                  onClick={() => handleLanguageChange("RU")}
                >
                  <span className="fi fi-ru"></span>
                  <span>Русский</span>
                  {selectedLanguage === "RU" && (
                    <LuCheck className="custom-dropdown-check" />
                  )}
                </button>
              </li>
            </ul>
          </div>

          {/* THEME -------------------------------------- */}
          <div className="dropdown custom-dropdown">
            <button
              className="btn custom-dropdown-btn"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              aria-label="Choose color theme"
            >
              {isDarkMode ? <LuMoon size={18} /> : <LuSun size={18} />}
              <LuChevronsUpDown className="custom-dropdown-chevron" />
            </button>

            <ul className="dropdown-menu custom-dropdown-menu">
              <li>
                <button
                  type="button"
                  className={`dropdown-item custom-dropdown-option ${
                    !isDarkMode ? "selected" : ""
                  }`}
                  onClick={() => {
                    if (isDarkMode) toggleTheme();
                  }}
                >
                  <LuSun />
                  <span>{t("common.navbar.theme.light")}</span>
                  {!isDarkMode && <LuCheck className="custom-dropdown-check" />}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className={`dropdown-item custom-dropdown-option ${
                    isDarkMode ? "selected" : ""
                  }`}
                  onClick={() => {
                    if (!isDarkMode) toggleTheme();
                  }}
                >
                  <LuMoon />
                  <span>{t("common.navbar.theme.dark")}</span>
                  {isDarkMode && <LuCheck className="custom-dropdown-check" />}
                </button>
              </li>
            </ul>
          </div>

          {/* HAMBURGER BUTTON -------------------------------------- */}
          <button
            type="button"
            onClick={() =>
              setActiveMenu(activeMenu === "mobile" ? null : "mobile")
            }
            className="navbar-toggler navbar-icon"
            aria-label="Toggle menu"
            aria-expanded={activeMenu === "mobile"}
            aria-controls="navbarMenuContent"
          >
            <FiMenu />
          </button>
        </div>
      </nav>

      {/* SEARCH OVERLAY -------------------------------------- */}
      <SearchOverlay
        searchOpen={activeMenu === "search"}
        searchClose={() => setActiveMenu(null)}
      />
    </div>
  );
};
