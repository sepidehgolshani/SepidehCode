import { Navigate } from "react-router-dom";
import { useAuthentication } from "../Context/AuthenticationContext";

export function ProtectedRoute({ children }) {
  const { user, isLoading } = useAuthentication();

  // Wait until Supabase finishes checking the current session
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // If there is no authenticated user, redirect to Sign In
  if (!user) {
    return <Navigate to="/signIn" replace />; //replace replaces the current route in the browser history with /signIn. This means the user cannot go back to the protected page by clicking the Back button.
  }

  // User is authenticated, so allow access to the protected page
  return children;
}
