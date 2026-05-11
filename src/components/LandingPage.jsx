import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CreditCard, ShieldCheck, Zap, Smartphone, LogOut } from "lucide-react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);

  // Persist user across refresh
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setPage("dashboard");
      }
    });
    return () => unsubscribe();
  }, []);

  if (user && page === "dashboard") {
    return <Dashboard user={user} logout={() => { setUser(null); setPage("landing"); }} />;
  }

  if (page === "signup") {
    return (
      <SignupPage
        onSignup={(u) => { setUser(u); setPage("dashboard"); }}
        goLogin={() => setPage("login")}
        goBack={() => setPage("landing")}
      />
    );
  }

  if (page === "login") {
    return (
      <LoginPage
        onLogin={(u) => { setUser(u); setPage("dashboard"); }}
        goSignup={() => setPage("signup")}
        goBack={() => setPage("landing")}
      />
    );
  }

  return <LandingPage goToSignup={() => setPage("signup")} goToLogin={() => setPage("login")} />;
}

// ---------------------- LANDING PAGE ----------------------
function LandingPage({ goToSignup, goToLogin }) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="w-full border-b bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <h1 className="text-xl font-semibold">PayHub</h1>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={goToLogin}>Login</Button>
            <Button onClick={goToSignup}>Sign Up</Button>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm text-gray-500 mb-3">Tired of paying bills one by one?</p>
          <h2 className="text-4xl font-bold">Pay all your bills in one place.</h2>
          <p className="mt-4 text-gray-600">Simple, fast and secure payments.</p>

          <div className="mt-6 flex gap-4">
            <Button onClick={goToSignup}>Create Free Account</Button>
            <Button variant="outline" onClick={goToLogin}>Login</Button>
          </div>
        </div>

        <div className="bg-gray-100 rounded-3xl p-6">
          <div className="bg-white p-4 rounded-xl">
            <p className="font-semibold mb-3">Bills</p>
            {["Electricity", "Water", "Internet"].map((b) => (
              <div key={b} className="flex justify-between mb-2">
                <span>{b}</span>
                <span>$120</span>
              </div>
            ))}
            <Button className="w-full mt-4">Pay All</Button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ---------------------- SIGNUP PAGE ----------------------
function SignupPage({ onSignup, goLogin, goBack }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSignup = async () => {
    try {
      const userCred = await createUserWithEmailAndPassword(auth, form.email, form.password);
      onSignup(userCred.user);
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-4">Sign Up</h2>

          <div className="space-y-3">
            <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>

          <Button className="w-full mt-4" onClick={handleSignup}>Create Account</Button>

          <p className="text-sm mt-3 text-center">
            Already have an account? <span className="underline cursor-pointer" onClick={goLogin}>Login</span>
          </p>

          <Button variant="ghost" className="mt-4 w-full" onClick={goBack}>Back to Landing</Button>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------------------- LOGIN PAGE ----------------------
function LoginPage({ onLogin, goSignup, goBack }) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleLogin = async () => {
    try {
      const userCred = await signInWithEmailAndPassword(auth, form.email, form.password);
      onLogin(userCred.user);
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardContent className="p-6">
          <h2 className="text-xl font-bold mb-4">Login</h2>

          <div className="space-y-3">
            <Input placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>

          <Button className="w-full mt-4" onClick={handleLogin}>Login</Button>

          <p className="text-sm mt-3 text-center">
            No account? <span className="underline cursor-pointer" onClick={goSignup}>Sign up</span>
          </p>

          <Button variant="ghost" className="mt-4 w-full" onClick={goBack}>Back to Landing</Button>
        </CardContent>
      </Card>
    </div>
  );
}

// ---------------------- DASHBOARD ----------------------
function Dashboard({ user, logout }) {
  const [bills, setBills] = useState([
    { id: 1, name: "Electricity", amount: 120, selected: false },
    { id: 2, name: "Water", amount: 80, selected: false },
    { id: 3, name: "Internet", amount: 200, selected: false },
  ]);

  const toggleBill = (id) => {
    setBills(prev => prev.map(b => b.id === id ? { ...b, selected: !b.selected } : b));
  };

  const total = bills.filter(b => b.selected).reduce((sum, b) => sum + b.amount, 0);

  const addBill = () => {
    setBills([...bills, { id: Date.now(), name: "New Bill", amount: 100, selected: false }]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Welcome {user.displayName || user.email}</h1>
          <Button variant="outline" onClick={logout} className="flex gap-2"><LogOut size={16}/> Logout</Button>
        </div>

        <Button onClick={addBill} className="mb-4">+ Add Bill</Button>

        <Card>
          <CardContent className="p-6">
            <h2 className="font-semibold mb-4">Your Bills</h2>

            {bills.map(bill => (
              <div
                key={bill.id}
                onClick={() => toggleBill(bill.id)}
                className={`flex justify-between p-4 rounded-xl cursor-pointer border ${
                  bill.selected ? "bg-black text-white" : "bg-white"
                }`}
              >
                <span>{bill.name}</span>
                <span>${bill.amount}</span>
              </div>
            ))}

            <div className="mt-6">
              <p className="text-lg font-semibold">Total: ${total}</p>
              <Button className="w-full mt-3">Pay Selected Bills</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}