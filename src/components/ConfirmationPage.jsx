import React, { useEffect } from "react";
import confetti from "canvas-confetti";

export default function PaymentConfirmation({ open, transaction, onClose }) {
  useEffect(() => {
    if (!open) return;

    const duration = 2500;
    const end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }, [open]);

  if (!open || !transaction) return null;

  const total = transaction.bills.reduce((sum, b) => sum + b.amount, 0);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 relative text-center">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-semibold mb-2">Payment Successful</h2>
        <p className="text-sm text-gray-500 mb-6">Your payment has been processed successfully.</p>

        <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-6 text-sm">
          📧 Receipt sent to <span className="font-medium">{transaction.email}</span>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 text-left mb-6">
          <p className="text-sm text-gray-500 mb-2">Transaction #</p>
          <p className="font-medium mb-3">{transaction.id}</p>

          <p className="text-sm text-gray-500 mb-2">Date</p>
          <p className="font-medium mb-4">{transaction.date}</p>

          <div className="space-y-2">
            {transaction.bills.map((bill, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span>{bill.name}</span>
                <span>${bill.amount.toFixed(2)}</span>
              </div>
            ))}

            <div className="border-t pt-2 flex justify-between font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button className="bg-black text-white py-2 rounded-xl hover:opacity-90" onClick={onClose}>
            View Transaction History
          </button>
          <button className="text-sm text-gray-500 hover:underline" onClick={onClose}>
            Return to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}