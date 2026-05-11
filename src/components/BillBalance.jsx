export function CheckBillBalancePage() {
  const providers = [
    "Electricity Company",
    "Water Utility",
    "Internet Provider",
    "Mobile Carrier"
  ];

  const [provider, setProvider] = React.useState("");
  const [account, setAccount] = React.useState("");
  const [billInfo, setBillInfo] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const checkBalance = () => {
    if (!provider || !account) return;

    setLoading(true);

    // Simulated API request
    setTimeout(() => {
      const mockAmount = (Math.random() * 150 + 20).toFixed(2);

      const today = new Date();
      const due = new Date(today.getTime() + Math.random() * 1000 * 60 * 60 * 24 * 14);

      setBillInfo({
        amount: mockAmount,
        dueDate: due.toLocaleDateString()
      });

       setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between">
          <h1 className="text-xl font-semibold">Check Bill Balance</h1>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-10">
        <div className="bg-white rounded-2xl shadow-sm p-8 space-y-6">

          <h2 className="text-lg font-semibold">Lookup Account Balance</h2>

          {/* Provider Selection */}
          <div>
            <label className="text-sm text-gray-600">Select Provider</label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              className="w-full border rounded-lg p-2 mt-1"
            >
              <option value="">Choose a provider</option>
              {providers.map((p, i) => (
                <option key={i} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* Account Number */}
          <div>
            <label className="text-sm text-gray-600">Account Number</label>
            <input
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              placeholder="Enter account number"
              className="w-full border rounded-lg p-2 mt-1"
            />
          </div>

          {/* Check Balance Button */}
          <div className="flex justify-between items-center pt-2">
            <button className="text-sm text-gray-500 hover:underline">
              Return to Homepage
            </button>

            <button
              onClick={checkBalance}
              className="bg-black text-white px-6 py-2 rounded-xl hover:opacity-90"
            >
              Check Balance
            </button>
          </div>

          {/* Result */}
          {loading && (
            <div className="text-center text-gray-500 pt-4">
              Checking balance...
            </div>
          )}

          {billInfo && !loading && (
            <div className="bg-gray-50 border rounded-xl p-6 text-center mt-4 space-y-3">
              <div>
                <p className="text-sm text-gray-500">Amount Due</p>
                <p className="text-3xl font-semibold mt-1">${billInfo.amount}</p>
              </div>

              <div>
                 <p className="text-sm text-gray-500">Due Date</p>
                <p className="font-medium">{billInfo.dueDate}</p>
              </div>

              <p className="text-xs text-gray-400">
                Retrieved for {provider}
              </p>

              <div className="pt-2 flex justify-center gap-3">
                <button className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-90">
                  Pay This Bill
                </button>

                <button className="border px-5 py-2 rounded-xl hover:bg-gray-100">
                  Add to Calendar
                </button>
              </div>
            </div>
          )}

        </div>
      </main>

            {/* Footer */}
      <footer className="text-center text-sm text-gray-500 py-4">
        © 2026 PayFlow
      </footer>
    </div>
  );
}

