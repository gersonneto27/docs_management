import Layout from "@/components/crm/layout";
import ClientList from "@/components/crm/client-list-fixed";

export default function ClientesPage() {
  return (
    <Layout>
      <div className="p-6">
        <ClientList />
      </div>
    </Layout>
  );
}
