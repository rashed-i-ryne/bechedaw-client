"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const RoleGuard = ({ allowedRoles = [], children }) => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace("/login");
      return;
    }
    if (allowedRoles.length && !allowedRoles.includes(session.user.role || "user")) {
      router.replace("/unauthorized");
    }
  }, [session, isPending, allowedRoles, router]);

  if (isPending || !session?.user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-border-subtle border-t-brand" />
      </div>
    );
  }

  if (allowedRoles.length && !allowedRoles.includes(session.user.role || "user")) {
    return null;
  }

  return children;
};

export default RoleGuard;