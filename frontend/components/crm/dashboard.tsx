import ClientBoard from "./client-board"
import Layout from "./layout"

export default function Dashboard() {
  const clients = [
    {
      id: "1",
      name: "PLASBRAS INDUSTRIA E COMERCIO PLASTICOS LTDA",
      principalSocio: "SALMA",
      faturamento: "R$26.000.000,00 (ano)",
      stage: 1,
    },
    {
      id: "2",
      name: "PARTUM ADMINISTRACOES E PARTICIPACOES S.A.",
      principalSocio: "AUGUSTO SCHWINGEL LUZ",
      faturamento: "R$99.000.000,00 (ano)",
      stage: 2,
    },
    {
      id: "3",
      name: "SERRANA SISTEMAS DE ENERGIA LTDA",
      principalSocio: "RODRIGO LUIS FURLAN",
      faturamento: "R$231.000.000,00 (ano)",
      stage: 3,
    },
    {
      id: "4",
      name: "MAGIC SURF LTDA",
      principalSocio: "FELIPE HUMBERTO PIRINOTTI",
      faturamento: "R$0,00 (ano)",
      stage: 4,
    },
    {
      id: "5",
      name: "Registrado como Pessoa Física",
      principalSocio: "FABIO LUIZ TOMIELLO",
      faturamento: "R$28.000.000,00 (ano)",
      isPessoaFisica: true,
      stage: 5,
    },
    {
      id: "6",
      name: "Registrado como Pessoa Física",
      principalSocio: "LEONARDO ZANETI",
      faturamento: "R$71.000.000,00 (ano)",
      isPessoaFisica: true,
      isEndOfList: true,
      stage: 7,
    },
    {
      id: "7",
      name: "COMERCIAL DE ALIMENTOS CR LTDA EM RECUPERACAO JUDICIAL",
      principalSocio: "CIRIO RIBEIRO DE ARAUJO",
      faturamento: "R$0,00 (ano)",
      stage: 1,
    },
    {
      id: "8",
      name: "BOSS SOLUCOES EMPRESARIAIS LOGISTICA E CONSTRUCAO LTDA",
      principalSocio: "BOSS SOLUCOES EMPRESARIAIS LOGISTICA, E CONSTRUTORA LTD",
      faturamento: "R$10.000.000,00 (ano)",
      stage: 2,
    },
    {
      id: "9",
      name: "GSA BIOTECNOLOGIA AGRICOLA LTDA",
      principalSocio: "GABRIEL SOARES ANTOCHEVICZ",
      faturamento: "R$0,00 (ano)",
      stage: 3,
    },
    {
      id: "10",
      name: "RESIDENZ ENGENHARIA LTDA",
      principalSocio: "DIEGO PUEKER PACCI",
      faturamento: "R$0,00 (ano)",
      stage: 4,
    },
    {
      id: "11",
      name: "JJ EMPREENDIMENTOS LTDA",
      principalSocio: "WELITON DA SILVA RODRIGUES",
      faturamento: "R$35.000.000,00 (ano)",
      stage: 5,
    },
    {
      id: "12",
      name: "Registrado como Pessoa Física",
      principalSocio: "EDER DE PAIVA",
      faturamento: "R$0,00 (ano)",
      isPessoaFisica: true,
      stage: 6,
    },
  ]

  return (
    <Layout>
      <ClientBoard initialClients={clients} />
    </Layout>
  )
}
