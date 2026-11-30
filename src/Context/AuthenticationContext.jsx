import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../Config/supabaseClient";

// Create a Context to store and share authentication state
// across the entire React application.
const AuthenticationContext = createContext(null);

export function AuthenticationProvider({ children }) {
  // Store the currently authenticated user.
  // If no user is logged in, user will be null.
  const [user, setUser] = useState(null);

  // Store the current Supabase session.
  const [session, setSession] = useState(null);

  // Prevent the app from making authentication decisions
  // before Supabase finishes checking the current session.
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get the existing session when the application starts.
    // This is especially important after refreshing the page.
    const getInitialSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      // Save the current session.
      setSession(session);

      // Get the user from the session.
      setUser(session?.user ?? null); // If the value on the left is null or undefined, use the value on the right.

      // Authentication check is finished.
      setIsLoading(false);
    };

    getInitialSession(); // Call the the function

    // Listen for authentication changes such as:
    // SIGN_IN, SIGN_OUT, TOKEN_REFRESH, etc.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      // Update the session whenever authentication changes.
      setSession(session);

      // Update the current user.
      setUser(session?.user ?? null); // If the value on the left is null or undefined, use the value on the right.
    });

    // Remove the authentication listener
    // when the provider is unmounted.
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthenticationContext.Provider
      value={{
        user,
        session,
        isLoading,
        signOut,
      }}
    >
      {children}
    </AuthenticationContext.Provider>
  );
}

// Custom hook for accessing authentication state
// from any component inside AuthenticationProvider.
export function useAuthentication() {
  return useContext(AuthenticationContext);
}

const signOut = async () => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
};

// CONTEXT ******************************************************************
// 1. Create an AuthenticationContext
//    I created an AuthenticationContext to share authentication-related
//    information throughout the application.

// 2. Create an AuthenticationProvider
//    The AuthenticationProvider manages authentication-related state
//    and provides that information to components inside the provider.

// 3. Wrap the application with AuthenticationProvider (in App.js)
//    I wrapped my application and routes with AuthenticationProvider
//    so components inside it can access the authentication information.

// 4. Create a useAuthentication custom hook
//    I created useAuthentication to make it easier for components to
//    access the AuthenticationContext.

// 5. Create a ProtectedRoute
//    ProtectedRoute protects specific pages and allows only authenticated
//    users to access them.

// Conceptually:

// AuthenticationContext
//         ↓
//    createContext()

// AuthenticationProvider
//         ↓
// provides authentication state

// useAuthentication
//         ↓
// useContext(AuthenticationContext)

// ProtectedRoute
//         ↓
// checks authentication state
//         ↓
// authenticated → allow access
// not authenticated → redirect to /signIn
// **************************************************************************
