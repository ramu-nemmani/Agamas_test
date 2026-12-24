import { useState, useRef } from "react";
import { Camera } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { auth, storage } from "../../firebase";
import { updateProfile } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

import ProfileDownloadsTab from "./tabs/ProfileDownloadsTab";
import MyBooksTab from "./tabs/MyBooksTab";
import ProfileSecurityTab from "./tabs/ProfileSecurityTab";
import ProfileDeleteTab from "./tabs/ProfileDeleteTab";
import ProfileDetailsTab from "./tabs/ProfileDetailsTab";

export default function Profile() {
  const { user: contextUser, updateUserProfile } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  const [refreshKey, setRefreshKey] = useState(0);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const fileInputRef = useRef(null);

  const tabs = [
    { id: "profile", label: "Profile" },
    { id: "books", label: "My Books" },
    { id: "downloads", label: "Downloads" },
    { id: "security", label: "Security" },
    { id: "delete", label: "Delete Account" },
  ];

  if (!contextUser) {
    return (
      <div
        className="min-h-screen bg-[#F6EFE6] flex flex-col items-center justify-center p-6 text-[#2A0D10]"
        style={{ fontFamily: "Questrial, Arial, sans-serif" }}
      >
        <div className="text-center max-w-md bg-[#FFFDF9] border border-[#E4D5CA] rounded-3xl p-8">
          <h2
            className="text-3xl font-normal text-[#2A0D10] mb-2"
            style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
          >
            Not Signed In
          </h2>
          <p className="text-[#5C494E] text-sm mb-6">Please sign in to view your profile.</p>
          <button
            onClick={() => navigate("/")}
            className="px-7 py-2.5 rounded-full bg-[#FF99D3] text-[#3D0012] text-sm font-normal hover:bg-[#63001E] hover:text-[#F6EFE6] transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  // Prioritize contextUser for reactive updates, then fallback to auth.currentUser
  const activeUser = contextUser || auth.currentUser;
  const displayName = contextUser?.name || activeUser?.displayName || "Reader";
  const initial = displayName.charAt(0).toUpperCase();

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !activeUser) return;

    setIsUploadingImage(true);
    try {
      const imageRef = ref(storage, `users/${activeUser.uid}/profile.jpg`);
      await uploadBytes(imageRef, file);
      const url = await getDownloadURL(imageRef);

      // Update both Firebase Auth profile and Firestore user document
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, { photoURL: url });
      }
      await updateUserProfile({ photoURL: url });

      setRefreshKey(prev => prev + 1); // trigger a re-render
    } catch (error) {
      console.error("Failed to upload image:", error);
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleRemoveImage = async () => {
    if (!activeUser) return;
    try {
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, { photoURL: "" });
      }
      await updateUserProfile({ photoURL: "" });
      setRefreshKey(prev => prev + 1); // trigger a re-render
    } catch (error) {
      console.error("Failed to remove image:", error);
    }
  };

  return (
    <div className="flex-grow" style={{ fontFamily: "Questrial, Arial, sans-serif" }}>
      <div className="bg-[#F6EFE6] min-h-screen pt-[calc(clamp(72px,5vw,90px)+32px)] pb-14 text-[#2A0D10]">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">

          {/* Top Section: DP & Details */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 mb-10 mt-4 w-full">
            <div className="flex flex-col items-center gap-3">
              <div
                className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#63001E] text-[#F6EFE6] border border-[#E4D5CA] flex items-center justify-center text-6xl sm:text-7xl font-normal shrink-0 group cursor-pointer overflow-hidden"
                style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
                onClick={() => fileInputRef.current?.click()}
              >
                {activeUser?.photoURL || contextUser?.photoURL ? (
                  <img
                    src={activeUser.photoURL || contextUser.photoURL}
                    alt={displayName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <span>{initial}</span>
                )}

                <div className="absolute inset-0 bg-[#2A0D10]/55 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-8 h-8 text-[#F6EFE6] mb-1" />
                  <span
                    className="text-[#F6EFE6] text-xs font-normal"
                    style={{ fontFamily: "Questrial, Arial, sans-serif" }}
                  >
                    {isUploadingImage ? "Uploading..." : "Change DP"}
                  </span>
                </div>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
              </div>

              {(activeUser?.photoURL || contextUser?.photoURL) && (
                <button
                  onClick={handleRemoveImage}
                  className="text-xs font-normal text-[#63001E] hover:text-[#3D0012] transition-colors"
                >
                  Remove Photo
                </button>
              )}
            </div>

            <div className="flex flex-col items-center sm:items-start text-center sm:text-left pt-2 sm:pt-4">
              <h1
                className="text-[36px] sm:text-[44px] leading-[1.1] font-normal mb-2 text-[#2A0D10]"
                style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
              >
                {displayName}
              </h1>
              <p className="text-[#5C494E] text-sm sm:text-base font-normal mb-4">
                {contextUser?.email || activeUser?.email}
              </p>
            </div>
          </div>

          {/* Horizontal Tabs */}
          <div className="border-b border-[#E4D5CA] mb-8 overflow-x-auto no-scrollbar">
            <nav className="flex gap-8 whitespace-nowrap min-w-max px-1">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-4 text-[15px] font-normal transition-colors relative
                      ${isActive
                        ? "text-[#63001E]"
                        : "text-[#7A6368] hover:text-[#2A0D10]"
                      }
                    `}
                  >
                    {tab.label}
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#63001E] rounded-t-full" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Main Content Area */}
          <main className="w-full" key={refreshKey}>
            {activeTab === "profile" && <ProfileDetailsTab onProfileUpdate={() => setRefreshKey(prev => prev + 1)} />}
            {activeTab === "books" && <MyBooksTab />}
            {activeTab === "downloads" && <ProfileDownloadsTab />}
            {activeTab === "security" && <ProfileSecurityTab />}
            {activeTab === "delete" && <ProfileDeleteTab />}
          </main>

        </div>
      </div>
    </div>
  );
}