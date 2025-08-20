import Dashboard from "@/components/crm/dashboard";
import AuthGuard from "@/components/auth/auth-guard";

export default function CRMPage() {
  return (
    <AuthGuard>
      <Dashboard />
    </AuthGuard>
  );
}
