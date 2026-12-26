"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Message received! Our support team will reply soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-xl flex-1 px-4 py-14">
        <h1 className="text-3xl font-extrabold text-sidebar">Contact Us</h1>
        <p className="mt-2 text-sm text-text-muted">Questions about verification, orders, or payouts? Send us a note.</p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-xl border border-border-subtle bg-surface p-6">
          <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
          <input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
          <textarea required rows={4} placeholder="How can we help?" value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand" />
          <button type="submit" className="w-full rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-brand-hover">
            Send Message
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;