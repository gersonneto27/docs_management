import { type NextRequest, NextResponse } from "next/server"
import { clientSchema } from "@/lib/validations/client"

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8000"

// Helper function to get auth token from request
function getAuthToken(request: NextRequest): string | null {
  const authHeader = request.headers.get("authorization")
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.substring(7)
  }
  return null
}

export async function GET(request: NextRequest) {
  try {
    const token = getAuthToken(request)
    if (!token) {
      return NextResponse.json({ error: "Token de autenticação necessário" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const page = searchParams.get("page") || "1"
    const search = searchParams.get("search") || ""
    const stage = searchParams.get("stage") || ""

    let queryParams = new URLSearchParams({ page })
    if (search) queryParams.append("search", search)
    if (stage) queryParams.append("stage", stage)

    const response = await fetch(`${BACKEND_URL}/api/clients/?${queryParams}`, {
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`)
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("GET /api/clients error:", error)
    return NextResponse.json({ error: "Erro ao buscar clientes" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = getAuthToken(request)
    if (!token) {
      return NextResponse.json({ error: "Token de autenticação necessário" }, { status: 401 })
    }

    const body = await request.json()

    // Validate the request body using Zod
    const validatedData = clientSchema.parse(body)

    const response = await fetch(`${BACKEND_URL}/api/clients/`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(validatedData),
    })

    if (!response.ok) {
      const errorData = await response.json()
      return NextResponse.json(
        { error: "Erro ao criar cliente", details: errorData },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(
      {
        message: "Cliente criado com sucesso",
        client: data,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("POST /api/clients error:", error)
    if (error instanceof Error) {
      return NextResponse.json({ error: "Dados inválidos", details: error.message }, { status: 400 })
    }

    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
