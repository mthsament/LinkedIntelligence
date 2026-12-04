import { AuthForm } from "@/components/auth-form";
import { login } from "@/app/auth/actions";

export default function LoginPage() {
  return <AuthForm title="Entrar" action={login} submitLabel="Entrar" altHref="/signup" altText="Não tem conta? Cadastre-se" autoComplete="current-password" />;
}
