import { RequireAuth } from "@/components/RequireAuth";
import Dashboard from "./Dashboard";

export default function ProtectedDashboard() {
  return (
    <RequireAuth>
      <Dashboard />
    </RequireAuth>
  );
}
