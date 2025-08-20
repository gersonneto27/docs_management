import ProcessTracker from "@/components/crm/process-tracker"

interface ProcessPageProps {
  params: {
    id: string
  }
}

// Mock client data - in a real app, this would come from an API
const getClientData = (id: string) => {
  const clients = [
    {
      id: "1",
      name: "PLASBRAS INDUSTRIA E COMERCIO PLASTICOS LTDA",
      principalSocio: "SALMA",
      faturamento: "R$26.000.000,00 (ano)",
      stage: 2,
    },
    {
      id: "2",
      name: "PARTUM ADMINISTRACOES E PARTICIPACOES S.A.",
      principalSocio: "AUGUSTO SCHWINGEL LUZ",
      faturamento: "R$99.000.000,00 (ano)",
      stage: 3,
    },
  ]

  return clients.find((client) => client.id === id)
}

export default function ProcessPage({ params }: ProcessPageProps) {
  const client = getClientData(params.id)

  if (!client) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Cliente não encontrado</h1>
      </div>
    )
  }

  return (
    <div className="p-6">
      <ProcessTracker clientId={client.id} clientName={client.name} currentStage={client.stage} />
    </div>
  )
}
