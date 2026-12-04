import { LucideIcon } from "lucide-react";


export const SETTINGS_BASE = "/dashboard/settings";


export type SettingsNavItem = {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
  ready: boolean; 
};
