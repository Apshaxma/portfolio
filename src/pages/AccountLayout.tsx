import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { ConvexReactClient } from "convex/react";
import { Outlet } from "react-router";

const url = import.meta.env.VITE_CONVEX_URL;
const client = url ? new ConvexReactClient(url) : null;

export default function AccountLayout() {
  if (!client) throw new Error("Account services are not configured");
  return (
    <ConvexAuthProvider client={client}>
      <Outlet />
    </ConvexAuthProvider>
  );
}
