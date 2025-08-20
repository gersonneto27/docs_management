import Dashboard from "@/components/kokonutui/dashboard";
import AuthGuard from "@/components/auth/auth-guard";

export default function DashboardPage() {
  return (
    <AuthGuard>
      <Dashboard />
    </AuthGuard>
  );
}
