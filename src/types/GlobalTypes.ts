import type { ReactNode } from "react";

export type AuthTypeProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;

  splash?: boolean;
};

export type Phase = "checking" | "splash" | "done";
export type Seen = "unknown" | "seen" | "unseen";


// useLoginSubmit()
export type LoginValues = {
  email: string;
  password: string;
  remember: boolean;
};

