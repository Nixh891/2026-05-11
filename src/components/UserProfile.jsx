import React, { useState } from "react";

export default function ProfileSettingsPage() {
  // === Theme & Notifications ===
  const [darkMode, setDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // === Profile Security ===
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [twoFAEnabled, setTwoFAEnabled] = useState(false);

  // === Toast messages ===
  const [toast, setToast] = useState("");

  // Handle toast
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  };

  // Handle password form changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validatePassword = () => {
    const newErrors = {};
    if (!form.oldPassword) newErrors.oldPassword = "Old password required";
    if (!form.newPassword) newErrors.newPassword = "New password required";
    if (form.newPassword && form.newPassword.length < 6)
      newErrors.newPassword = "Password must be at least 6 characters";
    if (form.confirmPassword !== form.newPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePasswordChange = () => {
    if (validatePassword()) {
      showToast("Password updated successfully!");
      setForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
      setErrors({});
    }
  };

  const toggleTwoFA = () => {
    setTwoFAEnabled(!twoFAEnabled);
    showToast(!twoFAEnabled ? "Two-Factor Authentication Enabled" : "Two-Factor Authentication Disabled");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl font-semibold">Profile Settings</h1>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 space-y-8">
        {/* Theme & Notifications */}
        <div className="bg-white rounded-2xl shadow-sm p-6 flex flex-col gap-4">
          <h2 className="text-lg font-semibold mb-2">Preferences</h2>

          <div className="flex justify-between items-center">
            <span>Dark Mode</span>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => { setDarkMode(!darkMode); showToast(darkMode ? "Light Mode Enabled" : "Dark Mode Enabled"); }}
              className="h-5 w-5"
            />
          </div>

          <div className="flex justify-between items-center">
            <span>Notifications</span>
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={() => { setNotificationsEnabled(!notificationsEnabled); showToast(notificationsEnabled ? "Notifications Disabled" : "Notifications Enabled"); }}
              className="h-5 w-5"
            />
          </div>
        </div>

        {/* Profile Security */}
        <div className="bg-white rounded-2xl shadow-sm p-6 space-y-6">
          <h2 className="text-lg font-semibold">Profile Security</h2>

          {/* Change Password */}
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="password"
              name="oldPassword"
              placeholder="Old Password"
              value={form.oldPassword}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.oldPassword && <p className="text-red-500 text-xs">{errors.oldPassword}</p>}

            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={form.newPassword}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.newPassword && <p className="text-red-500 text-xs">{errors.newPassword}</p>}

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm New Password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.confirmPassword && <p className="text-red-500 text-xs">{errors.confirmPassword}</p>}
          </div>

          <button
            onClick={handlePasswordChange}
            className="bg-black text-white px-6 py-2 rounded-xl hover:opacity-90"
          >
            Update Password
          </button>

          {/* Two-Factor Authentication */}
          <div className="flex justify-between items-center mt-4">
            <div>
              <span>Two-Factor Authentication</span>
              <p className="text-sm text-gray-500">Extra layer of security</p>
            </div>
            <input
              type="checkbox"
              checked={twoFAEnabled}
              onChange={toggleTwoFA}
              className="h-5 w-5"
            />
          </div>
        </div>
      </main>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-black text-white px-4 py-2 rounded-xl shadow-lg">
          {toast}
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t text-center text-sm text-gray-500 py-4">
        © 2026 PayFlow
      </footer>
    </div>
  );
}