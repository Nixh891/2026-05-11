import React from "react";
import { Button } from "@/components/ui/button";
import { CalendarDays } from "lucide-react";

export function PayBillPage() {
  const bills = [
    { name: "Electricity", account: "ACC-45821", amount: 82.40, dueDate: "2026-04-02" },
    { name: "Internet", account: "ACC-88321", amount: 65.00, dueDate: "2026-04-05" },
    { name: "Water", account: "ACC-11892", amount: 30.10, dueDate: "2026-04-09" },
    { name: "Mobile Phone", account: "ACC-99831", amount: 45.00, dueDate: "2026-04-12" },
  ];

  const [selectedBills, setSelectedBills] = React.useState([]);

  const toggleBill = (bill) => {
    setSelectedBills(prev =>
      prev.includes(bill) ? prev.filter(b => b !== bill) : [...prev, bill]
    );
  };

  const total = selectedBills.reduce((sum, bill) => sum + bill.amount, 0);

  const addToCalendar = (bill) => {
    const startDate = new Date(bill.dueDate);
    const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(bill.name)}+Payment&dates=${startDate.toISOString().replace(/-|:|\.\d+/g, '')}/${startDate.toISOString().replace(/-|:|\.\d+/g, '')}&details=Account+${bill.account}+due+${bill.amount}`;
    window.open(calendarUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Pay Bills</h1>
          <button className="text-sm text-gray-500 hover:underline">Back to Dashboard</button>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8">
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-6">Select Bills to Pay</h2>

          <div className="space-y-4">
            {bills.map((bill, i) => (
              <div key={i} className="flex items-center justify-between border rounded-xl p-4 hover:bg-gray-50">

                <div className="flex items-start gap-3">
                  <input type="checkbox" className="mt-1" checked={selectedBills.includes(bill)} onChange={() => toggleBill(bill)} />
                  <div>
                    <p className="font-medium">{bill.name}</p>
                    <p className="text-sm text-gray-500">Account: {bill.account}</p>
                    <p className="text-xs text-gray-400">Due: {new Date(bill.dueDate).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <p className="font-medium">${bill.amount.toFixed(2)}</p>
                  <Button size="sm" onClick={() => addToCalendar(bill)}>Add to Calendar</Button>
                </div>

              </div>
            ))}
          </div>

          {/* Sticky total summary */}
          <div className="mt-8 sticky bottom-0 bg-white p-4 border-t flex justify-between items-center">
            <span className="font-medium">Total Payment: ${total.toFixed(2)}</span>
            <div className="flex gap-4">
              <button className="text-sm text-gray-500 hover:underline">← Go Back</button>
              <button className="bg-black text-white px-6 py-2 rounded-xl hover:opacity-90" disabled={selectedBills.length === 0}>Review Payment</button>
            </div>
          </div>

        </div>
      </main>

      <footer className="text-center text-sm text-gray-500 py-4">
        © 2026 PayFlow
      </footer>
    </div>
  );
}
