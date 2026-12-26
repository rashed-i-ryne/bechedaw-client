"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { dashboardPathForRole } from "@/lib/format";

const AuthRedirectPage = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace("/login");
      return;
    }
    router.replace(dashboardPathForRole(session.user.role));
  }, [session, isPending, router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-4">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-border-subtle border-t-brand" />
      <p className="mt-4 text-sm font-medium text-text-muted">Signing you in...</p>
    </div>
  );
};

export default AuthRedirectPage;