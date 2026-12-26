const MAP = {
  approved: "bg-success-bg text-success-text",
  active: "bg-success-bg text-success-text",
  paid: "bg-success-bg text-success-text",
  delivered: "bg-success-bg text-success-text",
  new: "bg-success-bg text-success-text",
  pending: "bg-warning-bg text-warning-text",
  unpaid: "bg-warning-bg text-warning-text",
  confirmed: "bg-info-bg text-info-text",
  shipped: "bg-info-bg text-info-text",
  "like-new": "bg-info-bg text-info-text",
  rejected: "bg-danger-bg text-danger-text",
  failed: "bg-danger-bg text-danger-text",
  cancelled: "bg-danger-bg text-danger-text",
  banned: "bg-danger-bg text-danger-text",
  refurbished: "bg-violet-bg text-violet-text",
  featured: "bg-violet-bg text-violet-text",
  sold: "bg-neutral-bg text-neutral-text",
  used: "bg-neutral-bg text-neutral-text",
  refunded: "bg-neutral-bg text-neutral-text",
};

const StatusBadge = ({ value, className = "" }) => {
  const key = String(value || "").toLowerCase();
  const styles = MAP[key] || "bg-neutral-bg text-neutral-text";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${styles} ${className}`}>
      {String(value || "unknown").replace("-", " ")}
    </span>
  );
};

export default StatusBadge;