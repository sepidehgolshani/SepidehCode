import { useTranslation } from "react-i18next";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getUserProfile, updateUserProfile } from "../Services/authentication";
import { useAuthentication } from "../Context/AuthenticationContext";

import {
  FiUser,
  FiMail,
  FiCalendar,
  FiEdit,
  FiLock,
  FiLogOut,
} from "react-icons/fi";
import "../Styles/profile.css";

export const Profile = () => {
  const { t } = useTranslation();

  const [profile, setProfile] = useState(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    first_name: "",
    last_name: "",
  });

  const { user, signOut } = useAuthentication();
  const navigate = useNavigate();

  useEffect(() => {
    const getProfile = async () => {
      if (!user) {
        // If there is no authenticated user, stop the function
        setIsLoadingProfile(false);
        return;
      }
      try {
        const data = await getUserProfile(user.id); // Get the current user's profile using the service function

        setProfile(data); // Store the profile data in the profile state
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setIsLoadingProfile(false); // The profile request has finished
      }
    };

    getProfile(); // Fetch the user's profile
  }, [user]);

  const handleSignOut = async () => {
    setIsSigningOut(true);

    try {
      await signOut();
      navigate("/signIn");
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleEditingProfile = () => {
    if (isEditing) {
      setIsEditing(false);
      return;
    }

    setEditData({
      first_name: profile?.first_name || "",
      last_name: profile?.last_name || "",
    });

    setIsEditing(true);
  };

  const handleSaveProfile = async () => {
    setIsSavingProfile(true);
    try {
      const data = await updateUserProfile(user.id, editData); // Update the user's first and last name
      setProfile(data); // Store the updated profile in state
      setIsEditing(false); // Exit editing mode
    } catch (error) {
      console.error("Error updating profile:", error);
    } finally {
      setIsSavingProfile(false);
    }
  };

  return (
    <main className="profile-section">
      <div className="container">
        {/* Profile Header */}
        <div className="profile-header text-center mb-4">
          <div className="profile-avatar">
            <FiUser />
          </div>
          <h1 className="mt-3 mb-1">
            {isLoadingProfile ? (
              <div className="skeleton custom-skeleton mx-auto"></div>
            ) : (
              <div>
                {profile?.first_name || t("auth.profile.user")}
                {profile?.last_name || ""}
              </div>
            )}
          </h1>
        </div>

        <div className="row g-4">
          {/* Personal Information */}
          <div className="col-12 col-lg-7">
            <section className="profile-card h-100">
              <div className="profile-card-header">
                <div>
                  <h2>{t("auth.profile.personalInformation")}</h2>
                  <p>{t("auth.profile.personalDescription")}</p>
                </div>
                {/* Edit Button */}
                <button
                  type="button"
                  className="profile-edit-btn"
                  aria-label="Edit profile"
                  onClick={handleEditingProfile}
                >
                  <FiEdit />
                </button>
              </div>

              <div className="profile-info-list">
                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <FiUser />
                  </div>
                  <div>
                    <span>{t("auth.profile.firstName")}</span>
                    {isLoadingProfile ? (
                      <div className="skeleton custom-skeleton"></div>
                    ) : isEditing ? (
                      <input
                        type="text"
                        value={editData.first_name}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            first_name: e.target.value,
                          })
                        }
                      />
                    ) : (
                      <strong>
                        {profile?.first_name || t("auth.profile.notProvided")}
                      </strong>
                    )}
                  </div>
                </div>

                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <FiUser />
                  </div>
                  <div>
                    <span>{t("auth.profile.lastName")}</span>
                    {isLoadingProfile ? (
                      <div className="skeleton custom-skeleton"></div>
                    ) : isEditing ? (
                      <input
                        type="text"
                        value={editData.last_name}
                        onChange={(e) =>
                          setEditData({
                            ...editData,
                            last_name: e.target.value,
                          })
                        }
                      />
                    ) : (
                      <strong>
                        {profile?.last_name || t("auth.profile.notProvided")}
                      </strong>
                    )}
                  </div>
                </div>

                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <FiCalendar />
                  </div>
                  <div>
                    <span>{t("auth.profile.dateOfBirth")}</span>
                    {isLoadingProfile ? (
                      <div className="skeleton custom-skeleton"></div>
                    ) : (
                      <strong>
                        {profile?.date_of_birth ||
                          t("auth.profile.notProvided")}
                      </strong>
                    )}
                  </div>
                </div>
                {isEditing && (
                  <button
                    type="button"
                    onClick={handleSaveProfile}
                    className="profile-custom-btn"
                    disabled={isSavingProfile}
                  >
                    {isSavingProfile
                      ? t("auth.profile.saving")
                      : t("auth.profile.save")}
                  </button>
                )}
              </div>
            </section>
          </div>

          {/* Account */}
          <div className="col-12 col-lg-5">
            <section className="profile-card h-100">
              <div className="profile-card-header">
                <div>
                  <h2>{t("auth.profile.account")}</h2>
                  <p>{t("auth.profile.accountDescription")}</p>
                </div>
              </div>

              <div className="profile-info-list">
                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <FiMail />
                  </div>
                  <div>
                    <span>{t("auth.profile.email")}</span>
                    <strong>{user.email}</strong>
                  </div>
                </div>

                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <FiLock />
                  </div>
                  <div>
                    <span>{t("auth.profile.password")}</span>
                    <strong>••••••••</strong>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="profile-custom-btn mt-4"
                onClick={() => navigate("/forget-password")}
              >
                {t("auth.profile.changePassword")}
              </button>
            </section>
          </div>

          {/* Account Actions */}
          <div className="col-12">
            <section className="profile-card profile-action-card">
              <div>
                <h2>{t("auth.profile.accountActions")}</h2>
                <p>{t("auth.profile.signOutDescription")}</p>
              </div>

              <button
                type="button"
                className="profile-logout-btn"
                onClick={handleSignOut}
                disabled={isSigningOut}
              >
                <FiLogOut />

                {isSigningOut
                  ? t("auth.profile.loggingOut")
                  : t("auth.profile.logOut")}
              </button>
            </section>
          </div>

          <a
            className="profile-delete-account-link px-4 mt-1"
            href="/delete-account"
          >
            {t("auth.profile.deleteAccountPrefix")}{" "}
            <strong>{t("auth.profile.deleteAccountHighlight")}</strong>
            {t("auth.profile.deleteAccountSuffix")}
          </a>
        </div>
      </div>
    </main>
  );
};
