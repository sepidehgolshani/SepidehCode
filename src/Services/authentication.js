// We used SUPABASE for Authentication
import { supabase } from "../Config/supabaseClient";

// SIGN UP FUNCTION ******************************************************
export const signUpUser = async (data) => {
  // "data" contains the information entered in the signup form.
  const { data: authData, error: authError } = await supabase.auth.signUp({
    // Call Supabase Auth's signUp method to create a new user.
    email: data.email, // Use the email entered in the signup form.
    password: data.password, // Use the password entered in the signup form.
  });

  if (authError) {
    throw authError;
  }

  if (!authData.user) {
    throw new Error("User was not created."); // If there is no user, create and throw our own error.
  }

  const dateOfBirth = `${data.year}-${String(data.month).padStart(
    2,
    "0",
  )}-${String(data.day).padStart(2, "0")}`; // Convert year, month and day into YYYY-MM-DD format.
  // Example: 1987, 1, 5 → "1987-01-05"

  const { error: profileError } = await supabase.from("profiles").insert({
    // Insert the user's additional information into the "profiles" table.

    id: authData.user.id, // Use the same ID that Supabase Auth created for the user. This connects the profile to the authenticated user.
    first_name: data.firstName, // Save the user's first name.
    last_name: data.lastName, // Save the user's last name.
    date_of_birth: dateOfBirth, // Save the formatted date of birth.
    gender: data.gender, // Save the selected gender.
  });

  if (profileError) {
    throw profileError;
  }

  return authData; // If everything succeeds, return the authentication data.
};
// ***********************************************************************

// SIGN IN FUNCTION ******************************************************
export const signInUser = async (data) => {
  // "data" contains the email and password from the login form.
  const { data: authData, error } = await supabase.auth.signInWithPassword({
    // Ask Supabase Auth to sign in the user
    // using their email and password.
    email: data.email, // Send the email entered by the user.
    password: data.password, // Send the password entered by the user.
  });

  if (error) {
    throw error;
  }

  return authData; // If login is successful, return the authentication data.
};
// ***********************************************************************

// SEND RESET CODE *******************************************************
// OTP => Ont Time Password
export const sendResetCode = async (email) => {
  // It receives the user's email as an argument.
  console.log("🔥 SEND RESET CODE - SIGN IN WITH OTP");
  const { data, error } = await supabase.auth.signInWithOtp({
    // Call Supabase Auth's signInWithOtp method.
    // Supabase will send a one-time password (OTP) to the email.

    email,
    // Send the email received by the function.
    // This is shorthand for: email: email

    options: {
      shouldCreateUser: false,
      // If the email does not belong to an existing user,
      // Supabase should NOT create a new account.
    },
  });

  if (error) {
    throw error;
  }

  return data; // If successful, return the response from Supabase.
};
// ************************************************************************

// VERIFICATION RESET CODE ************************************************
export const verifyResetCode = async (email, token) => {
  // It receives two values: email → the user's email, token → the OTP code entered by the user
  const { data, error } = await supabase.auth.verifyOtp({
    // Call Supabase Auth's verifyOtp method
    // to check whether the OTP is valid.
    email, // The email address to which the OTP was sent.
    token, // The OTP code entered by the user.
    type: "email", // Tell Supabase that this OTP is an email-based verification code.
  });

  if (error) {
    throw error;
  }

  return data; // If verification is successful, return the data from Supabase.
};
// ************************************************************************

// UPDATING PASSWORD ******************************************************
export const updatePassword = async (password) => {
  // receive the new password as an argument.
  const { data, error } = await supabase.auth.updateUser({
    // Call Supabase Auth's updateUser method
    // to update information of the currently authenticated user.
    password, // Set the user's password to the new password.
  });

  if (error) {
    throw error;
  }

  return data; // If successful, return the data received from Supabase.
};
// ************************************************************************

// GET USER PROFILE *******************************************************
export const getUserProfile = async (userId) => {
  // Get the user's profile from the "profiles" table
  const { data, error } = await supabase
    .from("profiles")
    .select("first_name, last_name, date_of_birth, gender") // Select only the profile fields we need
    .eq("id", userId) // Find the profile whose "id" matches the given userId
    .single(); // Expect exactly one profile record

  if (error) {
    throw error;
  }

  return data; // Return the user's profile data
};
// ***********************************************************************

// UPDATE USER PROFILE ***************************************************
export const updateUserProfile = async (userId, profileData) => {
  // Update the user's profile in the "profiles" table
  const { data, error } = await supabase
    .from("profiles")
    .update({
      // Set the new values for the user's first and last name
      first_name: profileData.first_name,
      last_name: profileData.last_name,
    })
    .eq("id", userId) // Update only the profile whose "id" matches the userId
    .select() // Return the updated row after the update
    .single(); // Expect exactly one updated profile

  if (error) {
    throw error;
  }

  return data; // Return the updated profile data
};
// ***********************************************************************

// VERIFY PASSWORD *******************************************************
export const verifyPassword = async (password) => {
  // Receive the password entered by the user as an argument.

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();
  // Get information about the currently authenticated user from the active Supabase session.

  if (userError || !user) {
    // If there is an error getting the user
    // or there is no authenticated user,
    // stop the function and show an authentication error.
    throw new Error("User is not authenticated.");
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    // Try to authenticate the current user again
    // using the password they entered.
    email: user.email, // Use the email address of the currently authenticated user.

    password, // Use the password entered by the user.
  });

  if (error) {
    throw new Error("Incorrect password.");
  }

  return data; // If authentication succeeds, the password is correct. Return the authentication data.
};

// ************************************************************************

// DELETE ACCOUNT *********************************************************
export const deleteAccount = async () => {
  // Call the Supabase Edge Function named "delete-account"
  const { data, error } = await supabase.functions.invoke("delete-account");

  if (error) {
    console.error("Delete account function error:", error);
    throw error;
  }

  return data; // If everything is successful, return the response data
};
// ************************************************************************
