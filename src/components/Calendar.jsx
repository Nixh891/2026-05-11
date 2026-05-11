import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import { CalendarDays } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function BillCalendarPage() {
  const [bills, setBills] = useState([
    { name: "Electricity", amount: 82.4, dueDate: "2026-04-02", paid: false },
    { name: "Internet", amount: 65.0, dueDate: "2026-04-05", paid: false },
    { name: "Water", amount: 30.1, dueDate: "2026-04-09", paid: false },
    { name: "Phone", amount: 45.0, dueDate: "2026-04-12", paid: false },
  ]);

  const [today, setToday] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [smsOptIn, setSmsOptIn] = useState(false);
  const userEmail = "user@example.com"; // Placeholder
  const userPhone = "+1234567890"; // Placeholder

  /* --- Push Notifications --- */
  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission().then((permission) => {
        console.log("Notification permission:", permission);
      });
    }
  }, []);

  useEffect(() => {
    bills.forEach((bill) => {
      const due = new Date(bill.dueDate);
      const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
      if (diffDays === 1 && !bill.paid && Notification.permission === "granted") {
        new Notification("Upcoming Bill Reminder", {
          body: `${bill.name} is due tomorrow ($${bill.amount.toFixed(2)})`,
        });
      }
    });
  }, [bills, today]);

  /* --- Handle Payment --- */
  const handlePayBill = async (bill) => {
    const newBills = [...bills];
    newBills[bills.indexOf(bill)].paid = true;
    setBills(newBills);

    // Placeholder for email receipt
    console.log(`Send email receipt to ${userEmail} for ${bill.name}`);

    // Placeholder for optional SMS alert
    if (smsOptIn) {
      console.log(`Send SMS to ${userPhone}: ${bill.name} paid!`);
    }

    alert(`Paid ${bill.name} successfully!`);
  };

  const renderBillStatus = (bill) => {
    const due = new Date(bill.dueDate);
    const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
    if (bill.paid) return <span className="text-green-600 font-semibold">Paid</span>;
    if (diffDays < 0) return <span className="text-red-600 font-semibold">Overdue by {-diffDays} day{diffDays === -1 ? "" : "s"}</span>;
    if (diffDays === 0) return <span className="text-orange-500 font-semibold">Due today</span>;
    return <span className="text-gray-600 font-medium">{diffDays} day{diffDays === 1 ? "" : "s"} left</span>;
  };

  const billsForDate = bills.filter(
    (bill) => new Date(bill.dueDate).toDateString() === selectedDate.toDateString()
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-semibold flex items-center gap-2">
            <CalendarDays /> Bill Calendar
          </h1>
          <button className="text-sm text-gray-500 hover:underline">Back to Dashboard</button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8 space-y-6">

        {/* Calendar */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6">
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
              tileClassName={({ date }) => {
                const dayBills = bills.filter(b => new Date(b.dueDate).toDateString() === date.toDateString());
                if (dayBills.some(b => !b.paid && new Date(b.dueDate) < today)) return "bg-red-100";
                if (dayBills.some(b => !b.paid && new Date(b.dueDate) >= today)) return "bg-green-100";
                return null;
              }}
            />
          </CardContent>
        </Card>

        {/* SMS Opt-In */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 flex items-center gap-4">
            <input
              type="checkbox"
              checked={smsOptIn}
              onChange={(e) => setSmsOptIn(e.target.checked)}
            />
            <label className="font-medium">Receive SMS alerts for bills</label>
          </CardContent>
        </Card>

        {/* Bills List */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">
              Bills on {selectedDate.toDateString()}
            </h2>
            {billsForDate.length === 0 && <p className="text-gray-500">No bills on this day</p>}
            <ul className="space-y-3">
              {billsForDate.map((bill, i) => (
                <li
                  key={i}
                  className={`flex justify-between items-center border rounded-lg p-3 cursor-pointer hover:bg-gray-50 ${
                    bill.paid ? "bg-gray-200" : ""
                  }`}
                  onClick={() => !bill.paid && handlePayBill(bill)}
                >
                  <div>
                    <p className="font-medium">{bill.name}</p>
                    <p className="text-sm text-gray-500">${bill.amount.toFixed(2)}</p>
                  </div>
                  <div>{renderBillStatus(bill)}</div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between text-sm text-gray-500">
          <p>© 2026 PayFlow</p>
          <div className="flex gap-4">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Support</a>
          </div>
        </div>
      </footer>

    </div>
  );
}