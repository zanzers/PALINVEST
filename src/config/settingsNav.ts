import { SETTINGS_BASE, SettingsNavItem } from "@/types/SettingType";
import { Bell, Plug, UserCog, Lock, Palette, MessageSquare } from "lucide-react";




export const settingsNav: SettingsNavItem[] = [
  { label: "Account", description: "Email, password and sign-in", href: `${SETTINGS_BASE}/account`, icon: UserCog, ready: false },
  { label: "Integrations", description: "AI assistants and social accounts", href: `${SETTINGS_BASE}/integrations`, icon: Plug, ready: true },
  { label: "Notifications", description: "Alerts for posts and messages", href: `${SETTINGS_BASE}/notifications`, icon: Bell, ready: false },
  { label: "Privacy", description: "Control what others can see", href: `${SETTINGS_BASE}/privacy`, icon: Lock, ready: false },
  { label: "Appearance", description: "Theme and display", href: `${SETTINGS_BASE}/appearance`, icon: Palette, ready: false },
  { label: "Messages", description: "Inquiry and chat preferences", href: `${SETTINGS_BASE}/messages`, icon: MessageSquare, ready: false },
];