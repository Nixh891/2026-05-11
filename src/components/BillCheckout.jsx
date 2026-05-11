import React, { useState } from "react";
import { useTransactions } from "./TransactionsContext";

export default function CheckoutPage({ onPaymentComplete, navigateToHistory }) {
  const bills = [
    { name: "Electricity", account: "ACC-45821", amount: 82.4 },
    { name: "Internet", account: "ACC-88321", amount: 65.0 },
    { name: "Water", account: "ACC-11892", amount: 30.1 },
    { name: "Mobile Phone", account: "ACC-99831", amount: 45.0 },
  ];

  const { addTransaction } = useTransactions();

  const [selected, setSelected] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postal: "",
    card: "",
    expiry: "",
    cvc: "",
  });

  const [errors, setErrors] = useState({});

  const toggleBill = (index) => {
    setSelected(
      selected.includes(index)
        ? selected.filter((i) => i !== index)
        : [...selected, index]
    );
  };

  const total = selected
    .map((i) => bills[i].amount)
    .reduce((sum, v) => sum + v, 0);

  /* CARD BRAND DETECTION */

  const detectCardBrand = (number) => {
    const cleaned = number.replace(/\s/g, "");
    if (/^4/.test(cleaned)) return "Visa";
    if (/^5[1-5]/.test(cleaned)) return "Mastercard";
    if (/^3[47]/.test(cleaned)) return "American Express";
    return "";
  };

  const cardLogos = {
    Visa: "https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png",
    Mastercard: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg",
    "American Express":
      "https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo.svg",
  };

  const cardBrand = detectCardBrand(form.card);

  /* FORMATTERS */

  const formatCardNumber = (value) => {
    return value
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  };

  const formatExpiry = (value) => {
    const cleaned = value.replace(/\D/g, "").slice(0, 4);
    if (cleaned.length >= 3) {
      return cleaned.slice(0, 2) + "/" + cleaned.slice(2);
    }
    return cleaned;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    let newValue = value;

    if (name === "card") newValue = formatCardNumber(value);
    if (name === "expiry") newValue = formatExpiry(value);

    setForm({ ...form, [name]: newValue });
  };

  /* VALIDATION */

  const validate = () => {
    const newErrors = {};

    if (selected.length === 0) newErrors.bills = "Select at least one bill";

    if (!form.name.trim()) newErrors.name = "Full name required";

    if (!form.email.includes("@")) newErrors.email = "Enter a valid email";

    if (!form.phone.trim()) newErrors.phone = "Phone required";

    if (!form.address.trim()) newErrors.address = "Address required";

    if (!form.city.trim()) newErrors.city = "City required";

    if (!form.postal.trim()) newErrors.postal = "Postal code required";

    if (form.card.replace(/\s/g, "").length < 13)
      newErrors.card = "Invalid card number";

    if (form.expiry.length !== 5) newErrors.expiry = "Invalid expiry";

    if (form.cvc.length < 3) newErrors.cvc = "Invalid CVC";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const isFormValid = () => {
    return (
      selected.length > 0 &&
      form.name &&
      form.email.includes("@") &&
      form.phone &&
      form.address &&
      form.city &&
      form.postal &&
      form.card.replace(/\s/g, "").length >= 13 &&
      form.expiry.length === 5 &&
      form.cvc.length >= 3
    );
  };

  /* SUBMIT */

  const handleSubmit = () => {
    if (!validate()) return;

    const transaction = {
      id: `TXN-${Math.floor(Math.random() * 1000000)}`,
      date: new Date().toLocaleDateString(),
      email: form.email,
      bills: selected.map((i) => bills[i]),
      total,
    };

    addTransaction(transaction);

    onPaymentComplete(transaction);

    setSelected([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl font-semibold">Checkout</h1>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-8 space-y-8">
        {/* BILL REVIEW */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Review Payment</h2>
          {errors.bills && (
            <p className="text-red-500 text-sm mb-2">{errors.bills}</p>
          )}
          <div className="space-y-3">
            {bills.map((bill, i) => (
              <div
                key={i}
                className="flex justify-between items-center border rounded-xl p-4"
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(i)}
                    onChange={() => toggleBill(i)}
                  />
                  <div>
                    <p className="font-medium">{bill.name}</p>
                    <p className="text-sm text-gray-500">
                      Account: {bill.account}
                    </p>
                  </div>
                </div>
                <p className="font-medium">${bill.amount.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* BILLING + CARD */}
        <div className="bg-white rounded-2xl shadow-sm p-6 grid md:grid-cols-2 gap-4">
          <div>
            <input
              name="name"
              placeholder="Full Name"
              autoComplete="billing name"
              value={form.name}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.name && (
              <p className="text-red-500 text-xs">{errors.name}</p>
            )}
          </div>

          <div>
            <input
              name="email"
              placeholder="Email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}
          </div>

          <div>
            <input
              name="phone"
              placeholder="Phone"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.phone && (
              <p className="text-red-500 text-xs">{errors.phone}</p>
            )}
          </div>

          <div>
            <input
              name="address"
              placeholder="Address"
              autoComplete="street-address"
              value={form.address}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.address && (
              <p className="text-red-500 text-xs">{errors.address}</p>
            )}
          </div>

          <div>
            <input
              name="city"
              placeholder="City"
              autoComplete="address-level2"
              value={form.city}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.city && (
              <p className="text-red-500 text-xs">{errors.city}</p>
            )}
          </div>

          <div>
            <input
              name="postal"
              placeholder="Postal Code"
              autoComplete="postal-code"
              value={form.postal}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.postal && (
              <p className="text-red-500 text-xs">{errors.postal}</p>
            )}
          </div>

          <div className="col-span-2 relative">
            <input
              name="card"
              placeholder="Card Number"
              autoComplete="cc-number"
              value={form.card}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full pr-16"
            />
            {cardBrand && (
              <img
                src={cardLogos[cardBrand]}
                alt={cardBrand}
                className="absolute right-3 top-2 h-6"
              />
            )}
            {errors.card && (
              <p className="text-red-500 text-xs">{errors.card}</p>
            )}
          </div>

          <div>
            <input
              name="expiry"
              placeholder="MM/YY"
              autoComplete="cc-exp"
              value={form.expiry}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.expiry && (
              <p className="text-red-500 text-xs">{errors.expiry}</p>
            )}
          </div>

          <div>
            <input
              name="cvc"
              placeholder="CVC"
              autoComplete="cc-csc"
              value={form.cvc}
              onChange={handleChange}
              className="border rounded-lg p-2 w-full"
            />
            {errors.cvc && (
              <p className="text-red-500 text-xs">{errors.cvc}</p>
            )}
          </div>

          <p className="text-xs text-gray-500 col-span-2 mt-2">
            🔒 Your payment information is securely encrypted.
          </p>
        </div>

        {/* ACTION BUTTONS */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <button
            onClick={handleSubmit}
            disabled={!isFormValid()}
            className={`px-8 py-3 rounded-xl text-white ${
              isFormValid()
                ? "bg-black hover:opacity-90"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Pay Now
          </button>

          <button
            className="text-sm text-gray-500 hover:underline"
            onClick={navigateToHistory}
          >
            View Transaction History
          </button>
        </div>
      </main>

      {/* STICKY SUMMARY */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-md">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <p className="font-medium">
            {selected.length} Bills Selected | Total: ${total.toFixed(2)}
          </p>

          <button
            onClick={handleSubmit}
            disabled={!isFormValid()}
            className={`px-6 py-2 rounded-xl text-white ${
              isFormValid() ? "bg-black" : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
}