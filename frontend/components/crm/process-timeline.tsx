"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CheckCircle, XCircle, MessageSquare, Calendar, User, Upload, ArrowRight } from "lucide-react"
import type { ProcessActivityData } from "@/lib/validations/process"

interface ProcessTimelineProps {
  activities: ProcessActivityData[]
}

const activityConfig = {
  document_upload: {
    icon: Upload,
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    label: "Documento Enviado",
  },
  document_approval: {
    icon: CheckCircle,
    color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    label: "Documento Aprovado",
  },
  document_rejection: {
    icon: XCircle,
    color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
    label: "Documento Rejeitado",
  },
  stage_change: {
    icon: ArrowRight,
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
    label: "Mudança de Etapa",
  },
  comment: {
    icon: MessageSquare,
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    label: "Comentário",
  },
  meeting: {
    icon: Calendar,
    color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400",
    label: "Reunião",
  },
}

export default function ProcessTimeline({ activities }: ProcessTimelineProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Histórico de Atividades
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-96">
          <div className="space-y-4">
            {activities.map((activity, index) => {
              const config = activityConfig[activity.type]
              const Icon = config.icon

              return (
                <div key={activity.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="p-2 rounded-full bg-gray-100 dark:bg-gray-800">
                      <Icon className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                    </div>
                    {index < activities.length - 1 && <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 mt-2" />}
                  </div>

                  <div className="flex-1 pb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm">{activity.title}</h4>
                      <Badge variant="outline" className={config.color}>
                        {config.label}
                      </Badge>
                    </div>

                    {activity.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{activity.description}</p>
                    )}

                    <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {activity.createdBy}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(activity.createdAt).toLocaleString("pt-BR")}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
