"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { authClient } from "@/lib/auth-client";

const RegisterForm = () => {
  const router = useRouter();
  const sp = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    profileImage: "",
    signupIntent: sp.get("role") === "sell" ? "sell" : "buy",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(form.password)) {
      return toast.error("Password needs 6+ characters with at least 1 uppercase and 1 lowercase letter.");
    }

    setLoading(true);
    try {
      const { error } = await authClient.signUp.email({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        image: form.profileImage.trim(),
        profileImage: form.profileImage.trim(),
        signupIntent: form.signupIntent,
      });
      if (error) return toast.error(error.message || "Registration failed.");

      toast.success(
        form.signupIntent === "sell"
          ? "Seller account created! Awaiting admin approval."
          : "Account created successfully!"
      );
      router.push(form.signupIntent === "sell" ? "/dashboard/seller" : "/dashboard/user");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full rounded-2xl border border-border-subtle bg-surface p-8 shadow-sm">
      <h1 className="text-2xl font-extrabold text-sidebar">Create your account</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="grid grid-cols-2 gap-2">
          {["buy", "sell"].map((intent) => (
            <button
              key={intent}
              type="button"
              onClick={() => setForm((p) => ({ ...p, signupIntent: intent }))}
              className={`rounded-lg border py-2.5 text-sm font-bold ${
                form.signupIntent === intent ? "border-brand bg-brand-soft text-brand" : "border-border-subtle text-text-muted"
              }`}
            >
              {intent === "buy" ? "I want to Buy" : "I want to Sell"}
            </button>
          ))}
        </div>

        <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
        <input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
        <input required type="password" placeholder="Password (6+ chars, A-Z & a-z)" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
        <input placeholder="Profile Image URL (optional)" value={form.profileImage} onChange={(e) => setForm((p) => ({ ...p, profileImage: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />

        {form.signupIntent === "sell" && (
          <p className="rounded-lg bg-warning-bg p-2.5 text-xs text-warning-text">
            Seller accounts start as pending and unlock listing creation after admin approval.
          </p>
        )}

        <button type="submit" disabled={loading} className="w-full rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-brand-hover disabled:opacity-60">
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-text-muted">
        Already have an account? <Link href="/login" className="font-semibold text-brand hover:underline">Login</Link>
      </p>
    </div>
  );
};

const RegisterPage = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-12">
      <Suspense fallback={<div className="w-full text-center text-sm text-text-muted">Loading...</div>}>
        <RegisterForm />
      </Suspense>
    </main>
    <Footer />
  </div>
);

export default RegisterPage;