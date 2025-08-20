"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Plus, Search, MoreHorizontal, Edit, Trash2, Eye, AlertCircle } from "lucide-react"
import { apiService } from "@/lib/api"

interface Client {
  id: number
  name: string
  email: string
  phone?: string
  company?: string
  position?: string
  principal_socio: string
  faturamento: string
  is_pessoa_fisica: boolean
  stage: number
  stage_display: string
  value: number
  notes?: string
  created_at: string
  updated_at: string
  created_by: {
    id: number
    username: string
    email: string
    first_name: string
    last_name: string
    phone?: string
  }
}

export default function ClientList() {
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    loadClients()
  }, [])

  const loadClients = async () => {
    try {
      setLoading(true)
      const response = await apiService.getClients()
      
      // A resposta pode ser um array direto ou um objeto com propriedade results
      if (Array.isArray(response)) {
        setClients(response)
      } else if (response && Array.isArray(response.results)) {
        setClients(response.results)
      } else {
        setClients([])
      }
    } catch (err: any) {
      console.error("Error loading clients:", err)
      setError("Erro ao carregar clientes")
      setClients([])
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este cliente?")) return

    try {
      await apiService.deleteClient(parseInt(id))
      await loadClients() // Recarregar a lista
    } catch (err: any) {
      console.error("Error deleting client:", err)
      setError("Erro ao excluir cliente")
    }
  }

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.company.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStageColor = (stage: number) => {
    const colors = {
      1: "bg-blue-100 text-blue-800",
      2: "bg-yellow-100 text-yellow-800",
      3: "bg-orange-100 text-orange-800",
      4: "bg-purple-100 text-purple-800",
      5: "bg-indigo-100 text-indigo-800",
      6: "bg-pink-100 text-pink-800",
      7: "bg-green-100 text-green-800",
    }
    return colors[stage as keyof typeof colors] || "bg-gray-100 text-gray-800"
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Clientes</h1>
          <p className="text-gray-600">Gerencie todos os seus clientes</p>
        </div>
        <Link href="/crm/clientes/adicionar">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Adicionar Cliente
          </Button>
        </Link>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Lista de Clientes</CardTitle>
          <CardDescription>
            Total: {filteredClients.length} cliente(s)
          </CardDescription>
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="Buscar clientes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Principal Sócio</TableHead>
                <TableHead>Estágio</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Criado por</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell>{client.email}</TableCell>
                  <TableCell>{client.company || "-"}</TableCell>
                  <TableCell>{client.principal_socio}</TableCell>
                  <TableCell>
                    <Badge className={getStageColor(client.stage)}>
                      {client.stage_display}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={client.is_pessoa_fisica ? "secondary" : "outline"}>
                      {client.is_pessoa_fisica ? "Pessoa Física" : "Pessoa Jurídica"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {client.created_by.first_name} {client.created_by.last_name}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Ações</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link href={`/crm/clientes/${client.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            Ver detalhes
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link href={`/crm/clientes/${client.id}/editar`}>
                            <Edit className="mr-2 h-4 w-4" />
                            Editar
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          onClick={() => handleDelete(client.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Excluir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {filteredClients.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8">
                    {searchTerm ? "Nenhum cliente encontrado" : "Nenhum cliente cadastrado"}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
                    <TooltipContent>
                      <p>Informações sobre {step.name}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {clients.map((client) => (
          <div
            key={client.id}
            className={cn(
              "bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden",
              "hover:shadow-md transition-shadow duration-200",
            )}
          >
            {client.isPessoaFisica && (
              <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 text-sm text-gray-700 dark:text-gray-300">
                Registrado como Pessoa Física
                {client.isEndOfList && <span className="block text-xs text-gray-500">Fim da lista.</span>}
              </div>
            )}

            <div className="p-4">
              <h3 className="font-medium text-gray-900 dark:text-white text-sm mb-3">{client.name}</h3>

              <div className="space-y-2 mb-4">
                <div className="text-xs">
                  <span className="text-gray-500 dark:text-gray-400">Principal Sócio: </span>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{client.principalSocio}</span>
                </div>

                <div className="text-xs">
                  <span className="text-gray-500 dark:text-gray-400">Faturamento: </span>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{client.faturamento}</span>
                </div>
              </div>

              <button className="flex items-center text-xs text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <span>Acompanhar processo</span>
                <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
