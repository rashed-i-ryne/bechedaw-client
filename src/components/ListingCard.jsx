import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { formatBDT, FALLBACK_IMG } from "@/lib/format";

const ListingCard = ({ listing }) => (
  <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border-subtle bg-surface transition hover:-translate-y-0.5 hover:shadow-md">
    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-neutral-bg">
      <Image
        src={listing.images?.[0] || FALLBACK_IMG}
        alt={listing.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition duration-300 hover:scale-105"
      />
      {listing.isFeatured && (
        <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-white shadow">
          Featured
        </span>
      )}
    </div>

    <div className="flex flex-1 flex-col p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-xs font-semibold uppercase tracking-wide text-brand">
          {listing.categoryName || "Marketplace"}
        </span>
        <StatusBadge value={listing.condition} />
      </div>

      <h3 className="mt-2 line-clamp-1 text-base font-bold text-text-primary">{listing.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm text-text-muted">{listing.description}</p>

      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-extrabold text-sidebar">{formatBDT(listing.price)}</span>
          <span className="flex items-center gap-1 text-xs text-text-muted">
            <MapPin className="h-3.5 w-3.5" /> {listing.location}
          </span>
        </div>
        <Link
          href={`/listings/${listing._id}`}
          className="mt-3 block w-full rounded-lg bg-brand py-2 text-center text-sm font-semibold text-white transition hover:bg-brand-hover"
        >
          View Details
        </Link>
      </div>
    </div>
  </article>
);

export default ListingCard;