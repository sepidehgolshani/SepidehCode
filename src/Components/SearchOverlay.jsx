import Fuse from "fuse.js";

import { useTranslation } from "react-i18next";

import { useEffect, useMemo, useRef, useState } from "react";
import { searchData } from "../data/searchData";

import { FiSearch, FiArrowRight, FiX } from "react-icons/fi";

import "../Styles/search.css";

export const SearchOverlay = ({ searchOpen, searchClose }) => {
  const { t, i18n } = useTranslation();

  const searchRef = useRef(null); // Reference to the Search element to detect clicks inside or outside

  // Reference to the search input for automatic focus
  const inputRef = useRef(null);

  // Create and memoize the translated search data
  const translatedSearchData = useMemo(() => {
    // Loop through each static search item
    return searchData.map((item) => ({
      // Preserve the original ID and URL
      ...item,

      // Get the translated title
      title: t(`common.search.data.${item.id}.title`),

      // Get the translated content
      content: t(`common.search.data.${item.id}.content`),

      // Get the translated keywords as an array
      keywords: t(`common.search.data.${item.id}.keywords`, {
        returnObjects: true,
      }),
    }));

    // Recalculate the search data when the language changes
  }, [t, i18n.language]);

  const [searchQuery, setSearchQuery] = useState("");

  // Create and memoize the Fuse.js search engine
  const fuse = useMemo(() => {
    return new Fuse(translatedSearchData, {
      // Define which properties should be searchable
      keys: [
        { name: "title", weight: 0.5 }, // Highest priority
        { name: "keywords", weight: 0.3 }, // Medium priority
        { name: "content", weight: 0.2 }, // Lowest priority
      ],

      // Control how closely the search term must match the text
      // Lower values make the search more strict
      threshold: 0.3,

      // Allow matches anywhere within the text
      ignoreLocation: true,

      // Set the minimum length of a matched character sequence
      minMatchCharLength: 2,

      // Include a relevance score for each search result
      includeScore: true,
    });

    // Recreate the search engine whenever the translated data changes
  }, [translatedSearchData]);

  // Calculate and memoize the search results
  const searchResults = useMemo(() => {
    // Remove unnecessary whitespace from the search input
    const query = searchQuery.trim();

    // Return an empty array if the search input is empty
    if (!query) return [];

    // Search through the indexed website data
    return (
      fuse

        // Find matching items and limit the results to 8
        .search(query, { limit: 8 })

        // Extract the original item from each Fuse.js result
        .map((result) => result.item)
    );

    // Recalculate the results whenever the search query
    // or the Fuse.js search engine changes
  }, [searchQuery, fuse]);

  useEffect(() => {
    if (!searchOpen) return; // Only run this effect when the search overlay is open
    // This function runs whenever the user clicks somewhere on the page
    const handleClickOutside = (event) => {
      if (
        searchRef.current && // Access the search element
        !searchRef.current.contains(event.target) && // Check if the click happened outside the search overlay
        !event.target.closest(".search-btn") // Make sure it was not the search button
      ) {
        searchClose(); // Close the search overlay when clicking outside
      }
    };

    document.addEventListener("mousedown", handleClickOutside); // Listen for mouse clicks anywhere in the document

    return () => {
      // Remove the event listener when the component is unmounted
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchOpen, searchClose]); //  when searchOpen/searchClose changes

  useEffect(() => {
    if (!searchOpen) return; // Only run when the search overlay is open
    const initialScrollY = window.scrollY; // Save the scroll position when search opens
    const scrollThreshold = 80; // Set the minimum downward scroll distance to 80px
    const handleScroll = () => {
      // Calculate how far the user has scrolled down from the initial position
      const scrollDistance = window.scrollY - initialScrollY;
      if (scrollDistance > scrollThreshold) {
        searchClose(); // Close the search overlay after scrolling down more than 80px
      }
    };
    // Listen for page scrolling without affecting scroll performance
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    // Remove the scroll event listener when search closes or component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [searchOpen, searchClose]); // Re-run when searchOpen or searchClose changes

  // Manage input focus and reset the search query
  useEffect(() => {
    if (searchOpen) {
      // Automatically focus the input when the search opens
      inputRef.current?.focus({ preventScroll: true });
    } else {
      // Remove focus when the search closes
      inputRef.current?.blur();

      // Clear the search input
      setSearchQuery("");
    }
  }, [searchOpen]);

  // Handle keyboard navigation inside the search input
  const handleSearchKeyDown = (event) => {
    // Check if the Enter key was pressed
    if (event.key === "Enter" && searchResults.length > 0) {
      // Prevent the default browser behavior
      event.preventDefault();

      // Get the first search result
      const firstResult = searchResults[0];

      // Close the search overlay
      searchClose();

      // Navigate to the first search result
      window.location.href = firstResult.url;
    }
  };

  return (
    <div className="search-container">
      <div
        className={`search-backdrop ${
          searchOpen ? "search-backdrop-open" : ""
        }`}
      />

      <div
        ref={searchRef}
        className={`search-overlay ${searchOpen ? "search-overlay-open" : ""}`}
      >
        <div className="search-overlay-content">
          <div className="search-input-wrapper">
            <FiSearch className="search-icon" />

            <input
              ref={inputRef}
              type="search"
              placeholder={t("common.search.placeholder")}
              value={searchQuery}
              onKeyDown={handleSearchKeyDown}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoComplete="off"
              aria-label={t("common.search.placeholder")}
            />

            {/* Close button - mobile only */}
            <button className="search-close-btn ms-auto " onClick={searchClose}>
              <FiX />
            </button>
          </div>

          {/* QUICK LINKS */}
          {/* // Case 1: The search input is empty. Display Quick Links. Condition: !searchQuery.trim()
              // Case 2: Matching results are found. Display Suggested Results. Condition: searchResults.length > 0
              // Case 3: No matching results are found. Display "No Results Found". */}
          <div className="quick-links">
            {!searchQuery.trim() ? (
              <>
                <h2 className="quick-links-title">
                  {t("common.search.quickLinks.title")}
                </h2>

                <ul>
                  <li>
                    <a href="/about" onClick={searchClose}>
                      <FiArrowRight />
                      <span>{t("common.search.quickLinks.aboutMe")}</span>
                    </a>
                  </li>

                  <li>
                    <a href="/#projects" onClick={searchClose}>
                      <FiArrowRight />
                      <span>{t("common.search.quickLinks.myProjects")}</span>
                    </a>
                  </li>

                  <li>
                    <a href="/about#skills" onClick={searchClose}>
                      <FiArrowRight />
                      <span>
                        {t("common.search.quickLinks.technicalSkills")}
                      </span>
                    </a>
                  </li>

                  <li>
                    <a href="/about#story" onClick={searchClose}>
                      <FiArrowRight />
                      <span>
                        {t("common.search.quickLinks.professionalStory")}
                      </span>
                    </a>
                  </li>

                  <li>
                    <a href="/contact" onClick={searchClose}>
                      <FiArrowRight />
                      <span>{t("common.search.quickLinks.contactMe")}</span>
                    </a>
                  </li>
                </ul>
              </>
            ) : searchResults.length > 0 ? (
              <>
                <h2 className="quick-links-title">
                  {t("common.search.results.title")}
                </h2>

                <ul>
                  {searchResults.map((item) => (
                    <li key={item.id}>
                      <a href={item.url} onClick={searchClose}>
                        <FiArrowRight />
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <div className="search-no-results" role="status">
                <p>{t("common.search.noResults.title")} !</p>
                <span>{t("common.search.noResults.description")}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
