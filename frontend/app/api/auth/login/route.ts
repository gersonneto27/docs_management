import { type NextRequest, NextResponse } from "next/server"
import { loginSchema } from "@/lib/validations/auth"

// Mock user database
const mockUsers = [
  {
    id: "1",
    name: "Carlos Silva",
    email: "admin@aci.com",
    password: "123456", // In production, this would be hashed
    role: "admin",
  },
  {
    id: "2",
    name: "Maria Santos",
    email: "user@aci.com",
    password: "123456",
    role: "user",
  },
]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate the request body using Zod
    const validatedData = loginSchema.parse(body)

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Find user by email
    const user = mockUsers.find((u) => u.email === validatedData.email)

    if (!user || user.password !== validatedData.password) {
      return NextResponse.json({ error: "Email ou senha incorretos" }, { status: 401 })
    }

    // In production, you would generate a proper JWT token
    const token = `mock_token_${user.id}_${Date.now()}`

    // Create response with user data
    const response = NextResponse.json(
      {
        message: "Login realizado com sucesso",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 },
    )

    // Set cookie for authentication
    response.cookies.set("auth_token", token, {
      httpOnly: false, // Allow client-side access
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: validatedData.rememberMe ? 60 * 60 * 24 * 7 : 60 * 60 * 24, // 7 days or 1 day
      path: "/",
    })

    return response
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: "Dados inválidos", details: error.message }, { status: 400 })
    }

    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}
