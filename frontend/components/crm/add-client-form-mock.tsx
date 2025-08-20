"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, Save, AlertCircle, CheckCircle } from "lucide-react";

export default function AddClientFormMock() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    position: "",
    principal_socio: "",
    faturamento: "",
    is_pessoa_fisica: false,
    stage: "1",
    value: "",
    notes: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    // Simulação de salvamento
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setLoading(false);
    setSuccess(true);

    // Redirecionar após 2 segundos
    setTimeout(() => {
      router.push("/crm/clientes");
    }, 2000);
  };

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  if (success) {
    return (
      <div className="p-4 max-w-4xl mx-auto">
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            Cliente salvo com sucesso! Redirecionando...
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <div className="flex items-center mb-4">
        <Button
          variant="ghost"
          size="sm"
          className="mr-4"
          onClick={() => router.back()}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Adicionar Novo Cliente
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Preencha os dados para cadastrar um novo cliente no sistema
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Informações Básicas</CardTitle>
              <CardDescription>Dados principais do cliente</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Tipo de Cliente</Label>
                <RadioGroup
                  value={formData.is_pessoa_fisica ? "true" : "false"}
                  onValueChange={(value) =>
                    handleChange("is_pessoa_fisica", value === "true")
                  }
                  className="flex space-x-4 mt-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="false" id="juridica" />
                    <Label htmlFor="juridica" className="cursor-pointer">
                      Pessoa Jurídica
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="true" id="fisica" />
                    <Label htmlFor="fisica" className="cursor-pointer">
                      Pessoa Física
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="name">Nome / Razão Social *</Label>
                <Input
                  id="name"
                  placeholder="Nome completo ou razão social"
                  value={formData.name}
                  onChange={(e: any) => handleChange("name", e.target.value)}
                  required
                />
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@exemplo.com"
                  value={formData.email}
                  onChange={(e: any) => handleChange("email", e.target.value)}
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  placeholder="(11) 99999-9999"
                  value={formData.phone}
                  onChange={(e: any) => handleChange("phone", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="company">Empresa</Label>
                <Input
                  id="company"
                  placeholder="Nome da empresa"
                  value={formData.company}
                  onChange={(e: any) => handleChange("company", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="position">Cargo</Label>
                <Input
                  id="position"
                  placeholder="Cargo ou posição"
                  value={formData.position}
                  onChange={(e: any) =>
                    handleChange("position", e.target.value)
                  }
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Informações Comerciais</CardTitle>
              <CardDescription>Dados sobre o negócio</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="principal_socio">Principal Sócio *</Label>
                <Input
                  id="principal_socio"
                  placeholder="Nome do principal sócio"
                  value={formData.principal_socio}
                  onChange={(e: any) =>
                    handleChange("principal_socio", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <Label>Faturamento *</Label>
                <Select
                  onValueChange={(value) => handleChange("faturamento", value)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o faturamento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ate_81k">Até R$ 81.000</SelectItem>
                    <SelectItem value="81k_360k">
                      R$ 81.000 - R$ 360.000
                    </SelectItem>
                    <SelectItem value="360k_4_8mi">
                      R$ 360.000 - R$ 4.800.000
                    </SelectItem>
                    <SelectItem value="acima_4_8mi">
                      Acima de R$ 4.800.000
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Estágio do Processo</Label>
                <Select
                  onValueChange={(value) => handleChange("stage", value)}
                  defaultValue="1"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o estágio" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Lead</SelectItem>
                    <SelectItem value="2">Prospect</SelectItem>
                    <SelectItem value="3">Proposta</SelectItem>
                    <SelectItem value="4">Negociação</SelectItem>
                    <SelectItem value="5">Fechamento</SelectItem>
                    <SelectItem value="6">Cliente</SelectItem>
                    <SelectItem value="7">Perdido</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="value">Valor Potencial</Label>
                <Input
                  id="value"
                  type="number"
                  placeholder="0.00"
                  value={formData.value}
                  onChange={(e: any) => handleChange("value", e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="notes">Observações</Label>
                <Textarea
                  id="notes"
                  placeholder="Observações adicionais..."
                  value={formData.notes}
                  onChange={(e: any) => handleChange("notes", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end mt-6 space-x-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancelar
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Salvando...
              </div>
            ) : (
              <div className="flex items-center">
                <Save className="h-4 w-4 mr-2" />
                Salvar Cliente
              </div>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
