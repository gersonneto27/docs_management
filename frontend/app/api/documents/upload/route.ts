import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const documentId = formData.get("documentId") as string

    if (!file || !documentId) {
      return NextResponse.json({ error: "Arquivo e ID do documento são obrigatórios" }, { status: 400 })
    }

    // Validate file size (10MB max)
    const maxSize = 10 * 1024 * 1024 // 10MB in bytes
    if (file.size > maxSize) {
      return NextResponse.json({ error: "Arquivo muito grande. Tamanho máximo: 10MB" }, { status: 400 })
    }

    // Validate file type
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "image/jpeg",
      "image/jpg",
      "image/png",
    ]

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: "Tipo de arquivo não suportado" }, { status: 400 })
    }

    // Simulate file processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // In a real application, you would:
    // 1. Upload the file to a storage service (AWS S3, Google Cloud Storage, etc.)
    // 2. Save file metadata to database
    // 3. Update document status
    // 4. Send notifications

    const fileUrl = `https://example.com/documents/${documentId}/${file.name}`

    return NextResponse.json(
      {
        message: "Arquivo enviado com sucesso",
        document: {
          id: documentId,
          fileName: file.name,
          fileSize: file.size,
          fileType: file.type,
          fileUrl,
          uploadedAt: new Date().toISOString(),
          status: "uploaded",
        },
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
