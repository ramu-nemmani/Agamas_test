import { useState } from "react";
import { auth } from "../../../firebase";
import { updatePassword, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { useAuth } from "../../../context/AuthContext";

import googleLogo from "../../../assets/google logo.webp";

export default function ProfileSecurityTab() {
  const { user } = useAuth();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const currentUser = auth.currentUser || user;
  const isGoogleUser = currentUser?.providerData?.some(
    (p) => p.providerId === "google.com"
  );

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (!oldPassword) {
      setMessage({ type: "error", text: "Please enter your current password." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage({ type: "error", text: "Passwords do not match." });
      return;
    }
    if (newPassword.length < 6) {
      setMessage({ type: "error", text: "Password should be at least 6 characters." });
      return;
    }

    setIsUpdating(true);
    setMessage({ type: "", text: "" });

    try {
      if (auth.currentUser) {
        // Re-authenticate user first
        const credential = EmailAuthProvider.credential(auth.currentUser.email, oldPassword);
        await reauthenticateWithCredential(auth.currentUser, credential);
        
        // If successful, update password
        await updatePassword(auth.currentUser, newPassword);
        
        setMessage({ type: "success", text: "Password updated successfully!" });
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch (err) {
      console.error(err);
      if (err.code === "auth/invalid-credential" || err.code === "auth/wrong-password") {
        setMessage({ type: "error", text: "Incorrect current password." });
      } else if (err.code === "auth/requires-recent-login") {
        setMessage({ type: "error", text: "Security requirement: Please log out and log back in to change your password." });
      } else {
        setMessage({ type: "error", text: "Failed to update password. Please try again." });
      }
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div
      className="animate-in fade-in slide-in-from-bottom-4 duration-500"
      style={{ fontFamily: "Questrial, Arial, sans-serif" }}
    >
      <div className="mb-6">
        <h2
          className="text-[28px] font-normal text-[#2A0D10] mb-1 leading-tight"
          style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
        >
          Security
        </h2>
        <p className="text-sm text-[#5C494E]">Manage your password.</p>
      </div>
      <div className="bg-[#FFFDF9] rounded-3xl border border-[#E4D5CA] p-6 sm:p-8 max-w-xl">
        {isGoogleUser ? (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={googleLogo} alt="Google" className="w-6 h-6 shrink-0 object-contain" />
              <h3
                className="text-[#2A0D10] font-normal text-[22px]"
                style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
              >
                Google Account
              </h3>
            </div>
            <p className="text-[15px] leading-relaxed text-[#5C494E]">
              Passwords are managed from your Google account. To reset your Google password, use Google account recovery.
            </p>
          </div>
        ) : (
          <>
            <h3
              className="text-[#2A0D10] font-normal mb-6 text-[22px]"
              style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
            >
              Change Password
            </h3>
            
            {message.text && (
              <div className={`p-3 rounded-xl text-sm mb-6 border ${message.type === 'error' ? 'bg-[#F7DEE3]/55 text-[#63001E] border-[#63001E]/25' : 'bg-[#F6EFE6] text-[#2A0D10] border-[#E4D5CA]'}`}>
                {message.text}
              </div>
            )}

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div>
                <label className="block text-sm text-[#2A0D10] mb-1.5">Current Password</label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  className="w-full text-base text-[#2A0D10] border border-[#E4D5CA] bg-[#F6EFE6]/45 focus:bg-[#FFFDF9] rounded-xl focus:outline-none focus:border-[#63001E] focus:ring-1 focus:ring-[#63001E]/25 px-4 py-2.5 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-[#2A0D10] mb-1.5">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full text-base text-[#2A0D10] border border-[#E4D5CA] bg-[#F6EFE6]/45 focus:bg-[#FFFDF9] rounded-xl focus:outline-none focus:border-[#63001E] focus:ring-1 focus:ring-[#63001E]/25 px-4 py-2.5 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm text-[#2A0D10] mb-1.5">Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full text-base text-[#2A0D10] border border-[#E4D5CA] bg-[#F6EFE6]/45 focus:bg-[#FFFDF9] rounded-xl focus:outline-none focus:border-[#63001E] focus:ring-1 focus:ring-[#63001E]/25 px-4 py-2.5 transition-colors"
                  required
                />
              </div>
              <div className="pt-2">
                <button 
                  type="submit"
                  disabled={isUpdating}
                  className="px-7 py-2.5 bg-[#FF99D3] text-[#3D0012] hover:bg-[#63001E] hover:text-[#F6EFE6] font-normal rounded-full text-sm transition-colors disabled:opacity-50"
                >
                  {isUpdating ? "Updating..." : "Update Password"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
