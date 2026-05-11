import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {

  const [notifications, setNotifications] = React.useState({
    reminders: true,
    overdue: true,
    receipts: true
  });

  const [reminderTiming, setReminderTiming] = React.useState("3");
  const [darkMode, setDarkMode] = React.useState(false);
  const [defaultCard, setDefaultCard] = React.useState("Visa •••• 3482");
  const [showToast, setShowToast] = React.useState(false);

  const paymentMethods = [
    "Visa •••• 3482",
    "Mastercard •••• 7712"
  ];

  const triggerToast = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const toggleNotification = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key]
    });
    triggerToast();
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    triggerToast();
  };

  const exportData = () => {
    alert("Transaction export started");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl font-semibold">Settings</h1>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 space-y-6">

        {/* Notifications */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">Notifications</h2>

            <Toggle
              label="Bill Due Reminders"
              enabled={notifications.reminders}
              onChange={() => toggleNotification("reminders")}
            />

            <Toggle
              label="Overdue Bill Alerts"
              enabled={notifications.overdue}
              onChange={() => toggleNotification("overdue")}
            />

            <Toggle
              label="Payment Receipts"
              enabled={notifications.receipts}
              onChange={() => toggleNotification("receipts")}
            />

            <div>
              <p className="text-sm font-medium mb-2">Reminder Timing</p>

              <select
                value={reminderTiming}
                onChange={(e) => {
                  setReminderTiming(e.target.value);
                  triggerToast();
                }}
                className="border rounded-lg px-3 py-2 text-sm w-full"
              >
                <option value="0">Same Day</option>
                <option value="1">1 Day Before</option>
                <option value="3">3 Days Before</option>
                <option value="7">7 Days Before</option>
              </select>
            </div>

          </CardContent>
        </Card>

        {/* Payment Preferences */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">Payment Preferences</h2>

            <p className="text-sm text-gray-500">Default Payment Method</p>

            <select
              value={defaultCard}
              onChange={(e) => {
                setDefaultCard(e.target.value);
                triggerToast();
              }}
              className="border rounded-lg px-3 py-2 text-sm w-full"
            >
              {paymentMethods.map((card, i) => (
                <option key={i} value={card}>
                  {card}
                </option>
              ))}
            </select>

          </CardContent>
        </Card>

        {/* Security */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold">Security</h2>

            <Button variant="outline" className="w-full">
              Change Password
            </Button>

            <Button variant="outline" className="w-full">
              Enable Two-Factor Authentication
            </Button>

            <Button variant="ghost" className="w-full text-red-500">
              Log Out of All Devices
            </Button>

          </CardContent>
        </Card>

        {/* Appearance */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6">
            <Toggle
              label="Dark Mode"
              enabled={darkMode}
              onChange={toggleDarkMode}
            />
          </CardContent>
        </Card>

        {/* Data Export */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-3">Data & Privacy</h2>

            <Button
              variant="outline"
              className="w-full"
              onClick={exportData}
            >
              Export Transaction History
            </Button>

          </CardContent>
        </Card>

        {/* Account */}
        <Card className="rounded-2xl shadow-sm border-red-200">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-red-500 mb-3">
              Account
            </h2>

            <Button className="w-full bg-red-500 hover:bg-red-600 text-white">
              Delete Account
            </Button>

          </CardContent>
        </Card>

      </main>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-black text-white px-4 py-2 rounded-lg shadow-lg text-sm">
          ✓ Settings updated
        </div>
      )}

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 py-4">
        © 2026 PayFlow
      </footer>

    </div>
  );
}

/* Toggle Switch Component */

function Toggle({ label, enabled, onChange }) {
  return (
    <div className="flex justify-between items-center">

      <span className="text-sm">{label}</span>

      <button
        onClick={onChange}
        className={`relative w-11 h-6 rounded-full transition ${
          enabled ? "bg-black" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition ${
            enabled ? "translate-x-5" : ""
          }`}
        />
      </button>

    </div>
  );
}