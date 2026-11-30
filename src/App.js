import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { Navbar } from "./Components/Navbar";
import { Footer } from "./Components/Footer";

import { Signin } from "./Pages/Authentication/Signin";
import { Signup } from "./Pages/Authentication/Signup";
import { ForgetPassword } from "./Pages/Authentication/ForgetPassword/ForgetPassword";
import { ConfirmAccount } from "./Pages/Authentication/ForgetPassword/ConfirmAccount";
import { NewPassword } from "./Pages/Authentication/ForgetPassword/NewPassword";
import { Home } from "./Pages/Home";
import { About } from "./Pages/About";
import { Contact } from "./Pages/Contact";
import { FAQs } from "./Pages/FAQs";
import { AI } from "./Pages/AI";

import { Profile } from "./Components/Profile";
import { ProtectedRoute } from "./Components/ProtectedRoute";
import { DeleteAccount } from "./Pages/Authentication/DeleteAccount";

import { ScrollToTop } from "./Components/ScrollToTop";
import { AuthenticationProvider } from "./Context/AuthenticationContext";

import "./App.css";

function App() {
  // Initialize the theme using the saved preference from localStorage.
  // If no preference exists, Dark Mode will be the default.
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === null ? true : savedTheme === "dark";
  });

  // Save the selected theme to localStorage whenever it changes.
  // This keeps the user's preference after refreshing or reopening the website.
  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  // Toggle between Dark Mode and Light Mode.
  const toggleTheme = () => {
    setIsDarkMode((prevMode) => !prevMode);
  };

  return (
    <Router>
      <ScrollToTop />
      <AuthenticationProvider>
        <div className={`App ${isDarkMode ? "dark" : "light"}`}>
          <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/FAQs" element={<FAQs />} />
            <Route path="/AI" element={<AI />} />
            <Route
              path="/profile" // only when a user has logged in can access to profile page
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route path="/signin" element={<Signin />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forget-password" element={<ForgetPassword />} />
            <Route path="/confirm-account" element={<ConfirmAccount />} />
            <Route path="/new-password" element={<NewPassword />} />
            <Route path="/delete-account" element={<DeleteAccount />} />
          </Routes>
          <Footer />
        </div>
      </AuthenticationProvider>
    </Router>
  );
}

export default App;
