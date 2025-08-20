"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Users,
} from "lucide-react";

// Dados mockados temporários
const mockClients = [
  {
    id: "1",
    name: "PLASBRAS INDUSTRIA E COMERCIO PLASTICOS LTDA",
    email: "contato@plasbras.com.br",
    phone: "(11) 3456-7890",
    company: "PLASBRAS",
    position: "Diretor",
    principal_socio: "SALMA SOUZA",
    faturamento: "R$ 26.000.000 (ano)",
    is_pessoa_fisica: false,
    stage: 3,
    stage_display: "Proposta",
    value: 150000,
    created_by: {
      first_name: "Admin",
      last_name: "User",
    },
    created_at: "2025-01-15T10:30:00Z",
  },
  {
    id: "2",
    name: "João Silva",
    email: "joao.silva@email.com",
    phone: "(11) 98765-4321",
    company: "Freelancer",
    position: "Consultor",
    principal_socio: "João Silva",
    faturamento: "R$ 500.000 (ano)",
    is_pessoa_fisica: true,
    stage: 2,
    stage_display: "Prospect",
    value: 25000,
    created_by: {
      first_name: "Admin",
      last_name: "User",
    },
    created_at: "2025-01-10T14:20:00Z",
  },
  {
    id: "3",
    name: "TechSolutions LTDA",
    email: "contato@techsolutions.com",
    phone: "(11) 2222-3333",
    company: "TechSolutions",
    position: "CEO",
    principal_socio: "Maria Santos",
    faturamento: "R$ 5.000.000 (ano)",
    is_pessoa_fisica: false,
    stage: 6,
    stage_display: "Cliente",
    value: 75000,
    created_by: {
      first_name: "Admin",
      last_name: "User",
    },
    created_at: "2025-01-05T09:15:00Z",
  },
];

export default function ClientListMock() {
  const [clients] = useState(mockClients);
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este cliente?")) return;
    // Simulação - em produção removeria da lista
    console.log("Cliente removido:", id);
  };

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStageColor = (stage: number) => {
    const colors = {
      1: "bg-blue-100 text-blue-800",
      2: "bg-yellow-100 text-yellow-800",
      3: "bg-orange-100 text-orange-800",
      4: "bg-purple-100 text-purple-800",
      5: "bg-pink-100 text-pink-800",
      6: "bg-green-100 text-green-800",
      7: "bg-red-100 text-red-800",
    };
    return colors[stage as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Users className="h-6 w-6" />
            Clientes
          </h1>
          <p className="text-gray-600">Gerencie todos os seus clientes</p>
        </div>
        <Link href="/crm/clientes/adicionar">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Adicionar Cliente
          </Button>
        </Link>
      </div>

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
                <TableHead>Telefone</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Estágio</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Criado por</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client) => (
                <TableRow key={client.id}>
                  <TableCell className="font-medium">{client.name}</TableCell>
                  <TableCell>{client.email}</TableCell>
                  <TableCell>{client.phone || "-"}</TableCell>
                  <TableCell>{client.company || "-"}</TableCell>
                  <TableCell>
                    <Badge className={getStageColor(client.stage)}>
                      {client.stage_display}
                    </Badge>
                  </TableCell>
                  <TableCell>{formatCurrency(client.value)}</TableCell>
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
                    {searchTerm
                      ? "Nenhum cliente encontrado"
                      : "Nenhum cliente cadastrado"}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
