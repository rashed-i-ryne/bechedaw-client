"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import toast from "react-hot-toast";
import { MapPin, Eye, Heart, ShieldCheck, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StatusBadge from "@/components/StatusBadge";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { formatBDT, FALLBACK_IMG } from "@/lib/format";

const ListingDetailsPage = () => {
  const { id } = useParams();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [data, setData] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [shippingAddress, setShippingAddress] = useState("");
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    apiFetch(`/api/listings/${id}`)
      .then((res) => setData(res))
      .catch((err) => toast.error(err.message));
  }, [id]);

  const handleBuy = async (e) => {
    e.preventDefault();
    if (!session?.user) return router.push("/login");
    if (!shippingAddress.trim()) return toast.error("Enter a shipping address first.");

    setBuying(true);
    try {
      const orderRes = await apiFetch("/api/orders", {
        method: "POST",
        auth: true,
        body: { listingId: id, shippingAddress },
      });
      const payRes = await apiFetch("/api/payments/create-checkout-session", {
        method: "POST",
        auth: true,
        body: { orderId: orderRes.order._id },
      });
      window.location.href = payRes.url;
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBuying(false);
    }
  };

  const handleWishlist = async () => {
    if (!session?.user) return router.push("/login");
    try {
      const res = await apiFetch("/api/users/wishlist/toggle", {
        method: "POST",
        auth: true,
        body: { listingId: id },
      });
      toast.success(res.saved ? "Saved to wishlist" : "Removed from wishlist");
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (!data) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <div className="mx-auto max-w-6xl flex-1 p-12 text-center text-sm text-text-muted">Loading listing...</div>
        <Footer />
      </div>
    );
  }

  const { listing, seller, reviews } = data;
  const images = listing.images?.length ? listing.images : [FALLBACK_IMG];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border-subtle bg-neutral-bg">
              <Image src={images[activeImg]} alt={listing.title} fill className="object-cover" />
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {images.map((src, idx) => (
                  <button key={idx} type="button" onClick={() => setActiveImg(idx)} className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${activeImg === idx ? "border-brand" : "border-border-subtle"}`}>
                    <Image src={src} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase text-brand">{listing.categoryName}</span>
              <StatusBadge value={listing.condition} />
              <StatusBadge value={listing.status} />
            </div>
            <h1 className="text-3xl font-extrabold text-sidebar">{listing.title}</h1>
            <p className="text-3xl font-extrabold text-brand">{formatBDT(listing.price)}</p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
              <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {listing.location}</span>
              <span className="flex items-center gap-1"><Eye className="h-4 w-4" /> {listing.views} views</span>
            </div>

            <p className="whitespace-pre-line text-sm leading-relaxed text-text-primary">{listing.description}</p>

            {seller && (
              <div className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface p-4">
                <div className="flex items-center gap-3">
                  <Image src={seller.profileImage || FALLBACK_IMG} alt={seller.name} width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="flex items-center gap-1 text-sm font-bold text-text-primary">
                      {seller.businessName} <ShieldCheck className="h-4 w-4 text-success-text" />
                    </p>
                    <p className="flex items-center gap-1 text-xs text-text-muted">
                      <Star className="h-3.5 w-3.5 text-accent" /> {seller.avgRating || "New"} ({seller.reviewCount} reviews)
                    </p>
                  </div>
                </div>
                <StatusBadge value="approved" />
              </div>
            )}

            {["approved", "active"].includes(listing.status) && (
              <form onSubmit={handleBuy} className="space-y-3 rounded-xl border border-border-subtle bg-surface p-4">
                <label className="block text-sm font-semibold">Shipping Address</label>
                <input
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="House, Road, Area, City, Phone"
                  className="w-full rounded-lg border border-border-subtle px-3 py-2 text-sm outline-none focus:border-brand"
                />
                <div className="flex gap-2">
                  <button type="submit" disabled={buying} className="flex-1 rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-brand-hover disabled:opacity-60">
                    {buying ? "Redirecting to Stripe..." : `Buy Now (${formatBDT(listing.price)})`}
                  </button>
                  <button type="button" onClick={handleWishlist} className="rounded-lg border border-border-subtle px-4 hover:border-brand hover:text-brand" aria-label="Save to Wishlist">
                    <Heart className="h-5 w-5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <section className="mt-12">
          <h2 className="text-xl font-bold text-sidebar">Seller Reviews ({reviews?.length || 0})</h2>
          {reviews?.length ? (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {reviews.map((r) => (
                <div key={r._id} className="rounded-xl border border-border-subtle bg-surface p-4">
                  <p className="text-sm font-bold text-accent">{"★".repeat(r.rating)}</p>
                  <p className="mt-1 text-sm text-text-primary">{r.comment}</p>
                  <p className="mt-2 text-xs text-text-muted">— {r.reviewerName}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-sm text-text-muted">No reviews yet for this seller.</p>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ListingDetailsPage;