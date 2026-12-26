"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import ListingForm from "@/components/ListingForm";
import { apiFetch } from "@/lib/api";

const CreateListingPage = () => {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const handleCreate = async (payload) => {
    setBusy(true);
    try {
      await apiFetch("/api/listings", { method: "POST", auth: true, body: payload });
      toast.success("Listing submitted! It will go live after admin approval.");
      router.push("/dashboard/seller/listings");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-4">
      <h2 className="text-xl font-bold text-sidebar">Create New Listing</h2>
      <ListingForm onSubmit={handleCreate} submitLabel="Submit for Approval" busy={busy} />
    </div>
  );
};

export default CreateListingPage;