"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import ListingForm from "@/components/ListingForm";
import { apiFetch } from "@/lib/api";

const EditListingPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const [listing, setListing] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    apiFetch(`/api/listings/${id}`)
      .then((res) => setListing(res.listing))
      .catch((err) => toast.error(err.message));
  }, [id]);

  const handleUpdate = async (payload) => {
    setBusy(true);
    try {
      await apiFetch(`/api/listings/${id}`, { method: "PATCH", auth: true, body: payload });
      toast.success("Listing updated!");
      router.push("/dashboard/seller/listings");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (!listing) return <div className="h-48 animate-pulse rounded-xl bg-neutral-bg" />;

  return (
    <div className="max-w-3xl space-y-4">
      <h2 className="text-xl font-bold text-sidebar">Edit Listing</h2>
      <ListingForm initialData={listing} onSubmit={handleUpdate} submitLabel="Save Changes" busy={busy} />
    </div>
  );
};

export default EditListingPage;