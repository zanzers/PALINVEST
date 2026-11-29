"use client";

import { useState, containerVariants, itemVariants, Link, AlertCircle,  Checkbox, Label, FormField, type FormEvent, motion, useLoginSubmit, LoadingButton } from "./imports";



export function LoginForm() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const { submit, errors, formError, loading } = useLoginSubmit();
  

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    submit({ email, password, remember });
  }

  return (
    <motion.form onSubmit={onSubmit} noValidate className="space-y-5" variants={containerVariants} initial="hidden" animate="visible">

      {formError && (
        <motion.div variants={itemVariants} role="alert" className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{formError}</span>
        </motion.div>
      )}

      <motion.div variants={itemVariants}>
        <FormField label="Email" type="email" autoComplete="email" inputSize="md" labelSize="md" value={email} onChange={(e) => setEmail(e.target.value)} error={errors["email"]} />
      </motion.div>

      <motion.div variants={itemVariants}>
        <FormField label="Password" type="password" autoComplete="current-password" inputSize="md" labelSize="md" value={password} onChange={(e) => setPassword(e.target.value)} error={errors["password"]} />
      </motion.div>

      <motion.div variants={itemVariants} className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-2">
           <Checkbox id="remember" checked={remember} onCheckedChange={(v) => setRemember(v === true)} />

            <Label htmlFor="remember" className="text-sm font-normal text-muted-foreground">
              Remember this device
            </Label>
        </div>

        <Link href="/forgot-password" className="text-sm font-medium text-(--electric) hover:underline">
          Forgot password?
        </Link>
      </motion.div>

      <motion.div variants={itemVariants}>
        <LoadingButton type="submit" loading={loading}>
          Log In
        </LoadingButton>
      </motion.div>
    </motion.form>
  );
}