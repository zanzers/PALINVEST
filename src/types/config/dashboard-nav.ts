import { Bell, Home, MessageSquare, PlusCircle, Send, Settings, User, type LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
  primary?: boolean;
};

export const ROUTES = {
  home: "/dashboard",
  createListing: "/dashboard/listings",
  profile: "/dashboard/profile",
  publishing: "/dashboard/publishing",
  messages: "/dashboard/messages",
  notifications: "/dashboard/notifications",
  settings: "/dashboard/settings",
} as const;

// Desktop sidebar START
export const sidebarMain: NavItem[] = [
  { label: "Home", href: ROUTES.home, icon: Home, exact: true },
  { label: "Create Listing", href: ROUTES.createListing, icon: PlusCircle },
  { label: "Profile", href: ROUTES.profile, icon: User },
];

export const sidebarWorkspace: NavItem[] = [
  { label: "Publishing Management", href: ROUTES.publishing, icon: Send },
  { label: "Messages", href: ROUTES.messages, icon: MessageSquare },
  { label: "Notifications", href: ROUTES.notifications, icon: Bell },
  { label: "Settings", href: ROUTES.settings, icon: Settings },
];
// Desktop sidebar END

// Mobile bottom bar START
export const bottomNav: NavItem[] = [
  { label: "Home", href: ROUTES.home, icon: Home, exact: true },
  { label: "Messages", href: ROUTES.messages, icon: MessageSquare },
  { label: "Create", href: ROUTES.createListing, icon: PlusCircle, primary: true },
  { label: "Publishing", href: ROUTES.publishing, icon: Send },
  { label: "Profile", href: ROUTES.profile, icon: User },
];
// Mobile bottom bar END

export function isActive(pathname: string, item: NavItem) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}
