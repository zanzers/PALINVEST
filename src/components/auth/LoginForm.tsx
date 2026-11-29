"use client";

import { useState, useRouter, Link, AlertCircle, Loader2, Button, Checkbox, Label, loginSchema, fieldErrors, FormField, type FormEvent } from "./imports";
import { motion } from "motion/react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.9, 
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    const parsed = loginSchema.safeParse({ email, password });

    if (!parsed.success) {
      return setErrors(fieldErrors(parsed.error.issues));
    }

    setErrors({});
    setLoading(true);

    // TODO: replace with your real sign-in call.
    void remember;

    setLoading(false);
    router.push("/dashboard");
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {formError && (
        <motion.div
          variants={itemVariants}
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{formError}</span>
        </motion.div>
      )}

      <motion.div variants={itemVariants}>
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          inputSize="md"
          labelSize="md"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors["email"]}
        />
      </motion.div>

      <motion.div variants={itemVariants}>
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          inputSize="md"
          labelSize="md"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors["password"]}
        />
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="flex items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2">
          <Checkbox
            id="remember"
            checked={remember}
            onCheckedChange={(v) => setRemember(v === true)}
          />
          <Label
            htmlFor="remember"
            className="text-sm font-normal text-muted-foreground"
          >
            Remember this device
          </Label>
        </div>

        <Link
          href="/forgot-password"
          className="text-sm font-medium text-(--electric) hover:underline"
        >
          Forgot password?
        </Link>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Button
          type="submit"
          disabled={loading}
          className="h-12 w-full text-base"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Sign In to Dashboard
        </Button>
      </motion.div>
    </motion.form>
  );
}