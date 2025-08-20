import LoginForm from "@/components/auth/login-form";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata = {
  title: "Login - APP ACI 5.0",
  description: "Faça login no sistema de gestão de clientes",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        <LoginForm />

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © Ecossistema ACI. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </div>
  );
}
