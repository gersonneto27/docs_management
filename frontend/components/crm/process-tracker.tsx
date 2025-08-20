"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { FileText, Upload, CheckCircle, XCircle, Clock, AlertTriangle, Download, Eye, ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"
import { processStages, getDocumentsByStage } from "@/lib/data/process-documents"
import type { DocumentData, ProcessActivityData } from "@/lib/validations/process"
import DocumentUpload from "./document-upload"
import ProcessComments from "./process-comments"
import ProcessTimeline from "./process-timeline"

interface ProcessTrackerProps {
  clientId: string
  clientName: string
  currentStage: number
  onClose?: () => void
}

const statusConfig = {
  pending: {
    icon: Clock,
    label: "Pendente",
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  },
  uploaded: {
    icon: Upload,
    label: "Enviado",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  },
  approved: {
    icon: CheckCircle,
    label: "Aprovado",
    color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  },
  rejected: {
    icon: XCircle,
    label: "Rejeitado",
    color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  },
  expired: {
    icon: AlertTriangle,
    label: "Expirado",
    color: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
  },
}

const typeConfig = {
  required: {
    label: "Obrigatório",
    color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  },
  optional: {
    label: "Opcional",
    color: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
  },
  conditional: {
    label: "Condicional",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  },
}

export default function ProcessTracker({ clientId, clientName, currentStage, onClose }: ProcessTrackerProps) {
  const [documents, setDocuments] = useState<DocumentData[]>([])
  const [activities, setActivities] = useState<ProcessActivityData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProcessData()
  }, [clientId, currentStage])

  const loadProcessData = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Load documents for current stage
      const stageDocuments = getDocumentsByStage(currentStage)

      // Simulate some documents with different statuses
      const documentsWithStatus = stageDocuments.map((doc, index) => ({
        ...doc,
        status: index === 0 ? "approved" : index === 1 ? "uploaded" : index === 2 ? "rejected" : "pending",
        uploadedAt: index <= 2 ? new Date().toISOString() : undefined,
        approvedAt: index === 0 ? new Date().toISOString() : undefined,
        rejectedAt: index === 2 ? new Date().toISOString() : undefined,
        rejectionReason: index === 2 ? "Documento ilegível, favor reenviar com melhor qualidade" : undefined,
      })) as DocumentData[]

      setDocuments(documentsWithStatus)

      // Mock activities
      const mockActivities: ProcessActivityData[] = [
        {
          id: "1",
          type: "document_upload",
          title: "Documento enviado",
          description: "CNPJ da Empresa foi enviado",
          createdAt: new Date().toISOString(),
          createdBy: "Cliente",
        },
        {
          id: "2",
          type: "document_approval",
          title: "Documento aprovado",
          description: "CNPJ da Empresa foi aprovado",
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          createdBy: "Analista ACI",
        },
        {
          id: "3",
          type: "comment",
          title: "Comentário adicionado",
          description: "Solicitação de esclarecimentos sobre a planta baixa",
          createdAt: new Date(Date.now() - 7200000).toISOString(),
          createdBy: "Analista ACI",
        },
      ]

      setActivities(mockActivities)
    } catch (error) {
      console.error("Error loading process data:", error)
    } finally {
      setLoading(false)
    }
  }

  const calculateProgress = () => {
    if (documents.length === 0) return 0
    const approvedDocs = documents.filter((doc) => doc.status === "approved").length
    return Math.round((approvedDocs / documents.length) * 100)
  }

  const getRequiredDocuments = () => documents.filter((doc) => doc.type === "required")
  const getOptionalDocuments = () => documents.filter((doc) => doc.type !== "required")

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-white"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
          )}
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Acompanhar Processo</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">{clientName}</p>
          </div>
        </div>
        <Badge variant="outline" className="text-sm">
          Etapa {currentStage}: {processStages.find((s) => s.id === currentStage)?.name}
        </Badge>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Progresso da Documentação
          </CardTitle>
          <CardDescription>
            {documents.filter((d) => d.status === "approved").length} de {documents.length} documentos aprovados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progresso</span>
              <span>{calculateProgress()}%</span>
            </div>
            <Progress value={calculateProgress()} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <Tabs defaultValue="documents" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="documents">Documentos</TabsTrigger>
          <TabsTrigger value="timeline">Histórico</TabsTrigger>
          <TabsTrigger value="comments">Comentários</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-4">
          {/* Required Documents */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Documentos Obrigatórios</CardTitle>
              <CardDescription>Documentos necessários para prosseguir com o processo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {getRequiredDocuments().map((document) => (
                  <DocumentCard key={document.id} document={document} onUpdate={loadProcessData} />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Optional Documents */}
          {getOptionalDocuments().length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Documentos Adicionais</CardTitle>
                <CardDescription>Documentos opcionais ou condicionais</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {getOptionalDocuments().map((document) => (
                    <DocumentCard key={document.id} document={document} onUpdate={loadProcessData} />
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="timeline">
          <ProcessTimeline activities={activities} />
        </TabsContent>

        <TabsContent value="comments">
          <ProcessComments clientId={clientId} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

interface DocumentCardProps {
  document: DocumentData
  onUpdate: () => void
}

function DocumentCard({ document, onUpdate }: DocumentCardProps) {
  const StatusIcon = statusConfig[document.status].icon
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)

  return (
    <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
      <div className="flex items-start gap-3 flex-1">
        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <FileText className="h-4 w-4 text-gray-600 dark:text-gray-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-gray-900 dark:text-white text-sm">{document.name}</h4>
            <Badge variant="outline" className={cn("text-xs", typeConfig[document.type].color)}>
              {typeConfig[document.type].label}
            </Badge>
          </div>
          {document.description && (
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{document.description}</p>
          )}
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={cn("text-xs", statusConfig[document.status].color)}>
              <StatusIcon className="h-3 w-3 mr-1" />
              {statusConfig[document.status].label}
            </Badge>
            {document.uploadedAt && (
              <span className="text-xs text-gray-500">
                Enviado em {new Date(document.uploadedAt).toLocaleDateString("pt-BR")}
              </span>
            )}
          </div>
          {document.status === "rejected" && document.rejectionReason && (
            <div className="mt-2 p-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded text-xs text-red-700 dark:text-red-400">
              <strong>Motivo da rejeição:</strong> {document.rejectionReason}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {document.fileUrl && (
          <>
            <Button variant="ghost" size="sm">
              <Eye className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Download className="h-4 w-4" />
            </Button>
          </>
        )}
        {(document.status === "pending" || document.status === "rejected") && (
          <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-1" />
                {document.status === "rejected" ? "Reenviar" : "Enviar"}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Enviar Documento</DialogTitle>
                <DialogDescription>{document.name}</DialogDescription>
              </DialogHeader>
              <DocumentUpload
                documentId={document.id}
                onSuccess={() => {
                  setUploadDialogOpen(false)
                  onUpdate()
                }}
              />
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  )
}
