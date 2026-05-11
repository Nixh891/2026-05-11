import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarDays, CreditCard, PlusCircle, History, Wallet } from "lucide-react";

export default function BillPayHome() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="w-full bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between px-6 py-4">
          <h1 className="text-xl font-semibold">PayFlow</h1>
          <nav className="flex gap-4">
            <Button variant="ghost">Dashboard</Button>
            <Button variant="ghost">Profile</Button>
            <Button variant="ghost">Logout</Button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8">
        {/* Action Buttons */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="rounded-2xl shadow-sm hover:shadow-md transition">
            <CardContent className="flex flex-col items-center justify-center gap-3 p-6">
              <CreditCard />
              <p className="font-medium">Pay Bill</p>
              <Button className="w-full">Pay Now</Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm hover:shadow-md transition">
            <CardContent className="flex flex-col items-center justify-center gap-3 p-6">
              <PlusCircle />
              <p className="font-medium">Add Provider</p>

              <input
                type="text"
                placeholder="Search provider..."
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
              <Button className="w-full">Add</Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm hover:shadow-md transition">
            <CardContent className="flex flex-col items-center justify-center gap-3 p-6">
              <Wallet />
              <p className="font-medium">Check Balance</p>
              <Button className="w-full">View Bills</Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm hover:shadow-md transition">
            <CardContent className="flex flex-col items-center justify-center gap-3 p-6">
              <History />
              <p className="font-medium">Transaction History</p>
              <Button className="w-full">View History</Button>
            </CardContent>
          </Card>
        </div>

        {/* Calendar + Upcoming Bills */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <CalendarDays />
                <h2 className="text-lg font-semibold">Bill Due Calendar</h2>
              </div>

              <div className="h-64 flex items-center justify-center border rounded-xl text-gray-500">
                Calendar component goes here
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold mb-4">Upcoming Due Dates</h2>

              <ul className="space-y-3">
                <li className="flex justify-between border-b pb-2">
                  <span>Electricity</span>
                  <span>Apr 2</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Internet</span>
                  <span>Apr 5</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Water</span>
                  <span>Apr 9</span>
                </li>
                <li className="flex justify-between">
                  <span>Phone</span>
                  <span>Apr 12</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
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
