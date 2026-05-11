import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useTransactions } from "./TransactionsContext";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";

export default function TransactionHistoryPage({ navigateBack }) {
  const { transactions } = useTransactions();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    billType: "",
    status: "",
  });

  const [selectedTransaction, setSelectedTransaction] = useState(null);

  // Filter transactions based on filters
  const filteredTransactions = transactions.filter((tx) => {
    const txDate = new Date(tx.date);
    const start = filters.startDate ? new Date(filters.startDate) : null;
    const end = filters.endDate ? new Date(filters.endDate) : null;

    if (start && txDate < start) return false;
    if (end && txDate > end) return false;
    if (filters.billType && !tx.bills.some((b) => b.name === filters.billType))
      return false;
    if (filters.status) {
      const status = tx.paid ? "Paid" : "Overdue";
      if (status !== filters.status) return false;
    }
    return true;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Export to CSV
  const exportCSV = () => {
    const data = filteredTransactions.map((tx) => ({
      "Transaction ID": tx.id,
      Date: tx.date,
      Bills: tx.bills.map((b) => b.name).join(", "),
      Total: tx.total?.toFixed(2) || tx.bills.reduce((a, b) => a + b.amount, 0).toFixed(2),
      Status: tx.paid ? "Paid" : "Overdue",
    }));
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "transactions.xlsx");
  };

  // Export to PDF (simple)
  const exportPDF = async () => {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    filteredTransactions.forEach((tx, i) => {
      doc.text(`${i + 1}. ${tx.id} - ${tx.date} - $${tx.total?.toFixed(2)}`, 10, 10 + i * 10);
    });
    doc.save("transactions.pdf");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Transaction History</h1>
          <button
            className="text-sm text-gray-500 hover:underline"
            onClick={navigateBack}
          >
            Back to Checkout
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8 space-y-6">
        {/* Filters */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 flex flex-wrap gap-2 mb-4">
            <input
              type="date"
              aria-label="Filter transactions by start date"
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
              className="border rounded-lg p-2"
              placeholder="Start Date"
            />
            <input
              type="date"
              aria-label="Filter transactions by end date"
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
              className="border rounded-lg p-2"
              placeholder="End Date"
            />
            <select
              aria-label="Filter transactions by start date"
              value={filters.billType}
              onChange={(e) => setFilters({ ...filters, billType: e.target.value })}
              className="border rounded-lg p-2"
            >
              <option value="">All Bill Types</option>
              <option value="Electricity">Electricity</option>
              <option value="Internet">Internet</option>
              <option value="Water">Water</option>
              <option value="Phone">Phone</option>
            </select>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="border rounded-lg p-2"
            >
              <option value="">All Statuses</option>
              <option value="Paid">Paid</option>
              <option value="Overdue">Overdue</option>
            </select>

            <button
              onClick={exportCSV}
              aria-label="Export transactions as CSV/Excel"
              className="px-3 py-1 bg-blue-600 text-white rounded-lg"
            >
              Export CSV/Excel
            </button>
            <button
              onClick={exportPDF}
              aria-label="Export transactions as PDF"
              className="px-3 py-1 bg-red-600 text-white rounded-lg"
            >
              Export PDF
            </button>
          </CardContent>
        </Card>

        {/* Transaction List */}
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-4">All Transactions</h2>
            <ul className="divide-y">
              {paginatedTransactions.length === 0 && (
                <li className="text-center py-4 text-gray-400">No transactions found.</li>
              )}
              {paginatedTransactions.map((tx) => (
                <li
                tabIndex="0"
                role="button"
                onKeyDown={(e) => {
                    if (e.key === "Enter") setSelectedTx(tx);
                  }}
                  key={tx.id}
                  onClick={() => setSelectedTransactions(tx)}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-center py-3 cursor-pointer hover:bg-gray-50 rounded-lg px-2"
                >
                  <div className="flex flex-col sm:items-end mt-2 sm:mt-0">
                    <span className="font-medium">
                      {tx.bills.map((b) => b.name).join(", ")}
                    </span>
                    <span className="text-xs text-gray-500">Transaction #: {tx.id}</span>
                    <span className="text-xs text-gray-400">{tx.date}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-medium">
                      $
                      {tx.total?.toFixed(2) ||
                        tx.bills.reduce((a, b) => a + b.amount, 0).toFixed(2)}
                    </span>
                    <span className="text-sm text-green-600">Paid</span>
                  </div>
                </li>
              ))}
            </ul>

            {/* Pagination */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 border rounded-lg disabled:opacity-50"
              >
                Previous
              </button>
              <span className="px-3 py-1 border rounded-lg">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border rounded-lg disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Transaction Detail Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="transaction-summary-title">
          <div className="bg-white rounded-2xl w-96 p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              onClick={() => setSelectedTransaction(null)}
            >
              ✕
            </button>
            <h3 
            id="transaction-summary-title"
            className="text-lg font-semibold mb-4">Transaction Summary</h3>
            <p className="text-sm text-gray-500 mb-2">Transaction #: {selectedTransaction.id}</p>
            <p className="text-sm text-gray-500 mb-2">Date: {selectedTransaction.date}</p>
            <ul className="mb-2">
              {selectedTransaction.bills.map((b, i) => (
                <li key={i} className="flex justify-between text-sm border-b py-1">
                  <span>{b.name}</span>
                  <span>${b.amount.toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <p className="font-medium">Total: $
              {selectedTransaction.total?.toFixed(2) ||
               selectedTransaction.bills.reduce((a,b)=>a+b.amount,0).toFixed(2)}
            </p>
            <p className="text-sm text-green-600 mt-2">Status: Paid</p>
          </div>
        </div>
      )}
    </div>
  );
}