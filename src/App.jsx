import React, { useState } from "react";
import { TransactionsProvider } from "./TransactionsContext";
import CheckoutPage from "./CheckoutPage";
import TransactionHistoryPage from "./TransactionHistoryPage";
import PaymentConfirmation from "./PaymentConfirmation";

function App() {
  const [page, setPage] = useState("checkout"); // "checkout" | "history"
  const [confirmationOpen, setConfirmationOpen] = useState(false);
  const [lastTransaction, setLastTransaction] = useState(null);

  const handlePaymentComplete = (transaction) => {
    setLastTransaction(transaction);
    setConfirmationOpen(true);
  };

  return (
    <>
      {/* Hero / top section */}
      <section id="center">
        <h1 className="text-3xl font-bold text-center my-6">Welcome to PayFlow</h1>
      </section>

      {/* Pages */}
      {page === "checkout" && (
        <CheckoutPage
          onPaymentComplete={handlePaymentComplete}
          navigateToHistory={() => setPage("history")}
        />
      )}

      {page === "history" && (
        <TransactionHistoryPage navigateBack={() => setPage("checkout")} />
      )}

      {/* Payment Confirmation Modal */}
      {confirmationOpen && lastTransaction && (
        <PaymentConfirmation
          open={confirmationOpen}
          transaction={lastTransaction}
          onClose={() => setConfirmationOpen(false)}
        />
      )}
    </>
  );
}

// Wrap App in TransactionsProvider
export default function Root() {
  return (
    <TransactionsProvider>
      <App />
    </TransactionsProvider>
  );
}