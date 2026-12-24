import { useState } from "react";
import { Pen, Save, X } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";

export default function ProfileDetailsTab({ onProfileUpdate }) {
  const { user, updateUserProfile } = useAuth();

  // Editing state
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(user?.name || "");
  const [editPhone, setEditPhone] = useState(user?.phone || "");
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateUserProfile({
        name: editName,
        phone: editPhone
      });
      setIsEditing(false);
      if (onProfileUpdate) onProfileUpdate();
    } catch (error) {
      console.error("Failed to update profile", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditName(user?.name || "");
    setEditPhone(user?.phone || "");
    setIsEditing(false);
  };

  return (
    <div
      className="animate-in fade-in duration-500 max-w-3xl"
      style={{ fontFamily: "Questrial, Arial, sans-serif" }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-0 mb-8">
        <div>
          <h2
            className="text-[28px] font-normal text-[#2A0D10] mb-1 leading-tight"
            style={{ fontFamily: '"Crimson Text", Georgia, serif' }}
          >
            Profile Details
          </h2>
          <p className="text-[#5C494E] text-sm">Manage your personal information.</p>
        </div>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#F7DEE3] text-[#63001E] rounded-full text-sm font-normal hover:bg-[#FF99D3] hover:text-[#3D0012] transition-colors w-full sm:w-auto"
          >
            <Pen className="w-4 h-4" />
            Edit
          </button>
        ) : (
          <div className="flex items-center justify-center sm:justify-start gap-2 w-full sm:w-auto">
            <button
              onClick={handleCancel}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#FFFDF9] border border-[#E4D5CA] text-[#2A0D10] rounded-full text-sm font-normal hover:bg-[#F7DEE3]/40 transition-colors"
            >
              <X className="w-4 h-4" />
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#FF99D3] text-[#3D0012] hover:bg-[#63001E] hover:text-[#F6EFE6] rounded-full text-sm font-normal transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        )}
      </div>

      <div className="bg-[#FFFDF9] border border-[#E4D5CA] rounded-3xl p-6 sm:p-8 space-y-6">
        <div>
          <label className="block text-xs uppercase tracking-[0.12em] text-[#7A6368] mb-1.5">Full Name</label>
          {isEditing ? (
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E4D5CA] bg-[#F6EFE6]/45 focus:bg-[#FFFDF9] focus:outline-none focus:ring-1 focus:ring-[#63001E]/25 focus:border-[#63001E] transition-colors text-[#2A0D10] text-base"
            />
          ) : (
            <p className="text-base text-[#2A0D10]">{user?.name || "Not provided"}</p>
          )}
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.12em] text-[#7A6368] mb-1.5">Email Address</label>
          <p className="text-base text-[#5C494E]">{user?.email}</p>
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.12em] text-[#7A6368] mb-1.5">Phone Number</label>
          {isEditing ? (
            <input
              type="text"
              value={editPhone}
              onChange={(e) => setEditPhone(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E4D5CA] bg-[#F6EFE6]/45 focus:bg-[#FFFDF9] focus:outline-none focus:ring-1 focus:ring-[#63001E]/25 focus:border-[#63001E] transition-colors text-[#2A0D10] text-base"
              placeholder="Enter phone number"
            />
          ) : (
            <p className="text-base text-[#2A0D10]">{user?.phone || "Not provided"}</p>
          )}
        </div>
      </div>
    </div>
  );
}
