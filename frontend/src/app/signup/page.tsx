import { AuthForm } from "@/components/auth-form";
import { signup } from "@/app/auth/actions";

export default function SignupPage() {
  return <AuthForm title="Criar conta" action={signup} submitLabel="Criar conta" altHref="/login" altText="Já tem conta? Entrar" autoComplete="new-password" />;
}
