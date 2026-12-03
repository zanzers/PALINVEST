import { login } from "@/lib/api/authlib";
import { useState, useRouter, loginSchema, fieldErrors } from "../hooksImports";
import { LoginValues } from "@/types/GlobalTypes";


export function useLoginSubmit() {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit({ email, password, remember }: LoginValues) {
    setFormError(null);

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      return setErrors(fieldErrors(parsed.error.issues));
    }

    setErrors({});
    setLoading(true);

    const res = await login(parsed.data.email, parsed.data.password, remember);

    if (!res.ok) {
      setLoading(false);
      return setFormError(res.error);
    }

    const next = new URLSearchParams(window.location.search).get("next");
    const safe = next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";

    router.push(safe);
    router.refresh();
  }

  return { submit, errors, formError, loading };
}


// Trivy
// SonarQube