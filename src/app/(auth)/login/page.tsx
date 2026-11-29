import { AuthLayout } from "@/components/auth/AuthLayout";
import { LoginForm } from "@/components/auth/LoginForm";
import { LoadingLink } from "@/components/auth/LoadingLink";

export default function LoginPage() {
  return (
    <AuthLayout
      splash
      title="Welcome back"
      subtitle="Log in to manage your listings"
      footer={<>New here? <LoadingLink href="/signup" className="font-semibold text-primary hover:underline">Create an account</LoadingLink></>}>
      <LoginForm />
    </AuthLayout>
  );
}



// Skeleton
// shimmer