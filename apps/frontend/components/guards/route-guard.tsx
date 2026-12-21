"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useAuth } from "@/lib/hooks/use-auth";

type RouteGuardProps = {
  children: React.ReactNode;
  requireAuth?: boolean;
  allowGuest?: boolean;
  redirectTo?: string;
};

/**
 * Route guard component to protect pages based on authentication status
 *
 * @param requireAuth - If true, requires user to be authenticated (not guest)
 * @param allowGuest - If true, allows guest users to access the route
 * @param redirectTo - Custom redirect path if access is denied
 */
export function RouteGuard({
  children,
  requireAuth = false,
  allowGuest = true,
  redirectTo,
}: RouteGuardProps) {
  const { user, isAuthenticated, isGuest, isLoading } = useAuth();
  const router = useRouter();
  const shouldRedirect =
    (requireAuth && !isAuthenticated) || (!allowGuest && isGuest);
  const isAuthorized = !shouldRedirect && (!!user || !requireAuth);

  useEffect(() => {
    if (!isLoading && shouldRedirect) {
      const redirect = redirectTo || "/auth/login";

      router.push(
        `${redirect}?returnUrl=${encodeURIComponent(window.location.pathname)}`,
      );
    }
  }, [isLoading, shouldRedirect, redirectTo, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-b-2 border-t-2 border-primary" />
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // Show nothing if not authorized (will redirect)
  if (!isAuthorized) {
    return null;
  }

  // Render children if authorized
  return <>{children}</>;
}
