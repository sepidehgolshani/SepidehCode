import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// export const ScrollToTop = () => {
//   // Gets the current URL path from React Router
//   const { pathname } = useLocation();

//   useEffect(() => {
//     // Scrolls the window to the top whenever the route changes
//     window.scrollTo(0, 0);
//   }, [pathname]);
  
//   // This component does not render anything to the UI
//   return null;
// };

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Scroll to the target section if the URL contains a hash
    if (hash) {
      const sectionId = decodeURIComponent(hash.slice(1));

      // Wait for the new page to render before scrolling
      const frame = requestAnimationFrame(() => {
        const targetSection = document.getElementById(sectionId);

        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });

      return () => cancelAnimationFrame(frame);
    }

    // Scroll to the top when navigating to a page without a hash
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, [pathname, hash]);

  return null;
};
