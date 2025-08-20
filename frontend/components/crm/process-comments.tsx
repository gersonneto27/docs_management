"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Send, Lock, User, Calendar } from "lucide-react"
import { processCommentSchema, type ProcessCommentData } from "@/lib/validations/process"

interface ProcessCommentsProps {
  clientId: string
}

interface Comment {
  id: string
  content: string
  isInternal: boolean
  createdAt: string
  createdBy: string
  author: {
    name: string
    role: string
  }
}

export default function ProcessComments({ clientId }: ProcessCommentsProps) {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      content: "Documentação inicial recebida. Iniciando análise preliminar.",
      isInternal: false,
      createdAt: new Date().toISOString(),
      createdBy: "analyst1",
      author: {
        name: "Ana Silva",
        role: "Analista ACI",
      },
    },
    {
      id: "2",
      content: "Cliente solicitou prazo adicional para envio da planta baixa. Aprovado até sexta-feira.",
      isInternal: true,
      createdAt: new Date(Date.now() - 3600000).toISOString(),
      createdBy: "manager1",
      author: {
        name: "Carlos Santos",
        role: "Gerente",
      },
    },
  ])
  const [loading, setLoading] = useState(false)

  const form = useForm<ProcessCommentData>({
    resolver: zodResolver(processCommentSchema),
    defaultValues: {
      comment: "",
      isInternal: false,
    },
  })

  const onSubmit = async (data: ProcessCommentData) => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const newComment: Comment = {
        id: Date.now().toString(),
        content: data.comment,
        isInternal: data.isInternal,
        createdAt: new Date().toISOString(),
        createdBy: "current_user",
        author: {
          name: "Você",
          role: "Analista ACI",
        },
      }

      setComments((prev) => [newComment, ...prev])
      form.reset()
    } catch (error) {
      console.error("Error adding comment:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Add Comment Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Adicionar Comentário
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="comment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Comentário</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Digite seu comentário..." className="min-h-[100px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="isInternal"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="cursor-pointer flex items-center gap-2">
                        <Lock className="h-4 w-4" />
                        Comentário interno (não visível para o cliente)
                      </FormLabel>
                    </div>
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Enviar Comentário
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* Comments List */}
      <Card>
        <CardHeader>
          <CardTitle>Comentários ({comments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96">
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4 text-gray-500" />
                        <span className="font-medium text-sm">{comment.author.name}</span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {comment.author.role}
                      </Badge>
                      {comment.isInternal && (
                        <Badge
                          variant="outline"
                          className="text-xs bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400"
                        >
                          <Lock className="h-3 w-3 mr-1" />
                          Interno
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Calendar className="h-3 w-3" />
                      {new Date(comment.createdAt).toLocaleString("pt-BR")}
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{comment.content}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
