// ---------------------------------------------------------------------------------------------------------------------------------------------------
import { SocialLink } from "@/config/socialConfig";
import type { ReactNode } from "react";

export type AuthTypeProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;

  splash?: boolean;
};

// useLoginSubmit()
export type LoginValues = {
  email: string;
  password: string;
  remember: boolean;
};

// Facebook()
export type FacebookPage = {
  id: string;
  name: string;
  access_token: string;
  tasks?: string[];
}

export type SocialAccountSummary = {
  id: string;
  platform: string;
  name: string;
  externalId: string;
  status: string;
}

// LISTING OPTIONS
export type ListingOption = {
  id: string;
  code: string | null;
  title: string | null;
  status: string | null;
  description: string | null;
  imageUrls: string[];
};

export type PublishJobSummary = {
  id: string;
  caption: string;
  status: string;
  externalPostId: string | null;
  error: string | null;
  publishedAt: string | null;
  createdAt: string;
  accountName: string | null;
  imageUrls: string[];
  listingTitle: string | null;

}

// PUBLISHING
export type Input = {
  userId: string;
  listingId: string;
  accountId: string;
  caption: string;
  imageUrls: string[];
}

export type PublishingProps = {
  accounts: SocialAccountSummary[];
  listings: ListingOption[];
  jobs: PublishJobSummary[];
  schedules: ScheduleSummary[];
  upcoming: UpcomingJob[];
};

export type PublishFormProps = {
    accounts: PublishingProps["accounts"];
    listings: PublishingProps["listings"];
    onPublished: () => void;
};

export type jobsProps = {
    jobs: PublishingProps["jobs"];
};

export type ConnectedProps = {
    accounts: PublishingProps["accounts"];
    onRefresh: () => void;
};

export type ImageProps = {
  images: string[];
  onChange: (images: string[]) => void;
  listingImages: string[];
  disabled?: boolean;
};

export type NewSchedule = {
  listingId: string;
  accountId: string;
  caption: string;
  imageUrls: string[];
  days: number[];
  windows: number[];
  postsPerWindow: number;
  endsOn: string | null;
};
// SCHEDULING
export type ScheduleSummary = {
  id: string;
  listingTitle: string | null;
  accountName: string | null;
  caption: string;
  imageCount: number;
  days: number[];
  windows: number[];
  postsPerWindow: number;
  endsOn: string | null;
  active: boolean;
};

export type UpcomingJob = {
  id: string;
  scheduleId: string | null;
  caption: string;  
  scheduledAt: string;
  imageCount: number;
  listingTitle: string | null;
  accountName: string | null;
};

export type ScheduleInput = {
  listingId: string;
  accountId: string;
  caption: string;
  imageUrls: string[];
  days: number[];
  windows: number[];
  postsPerWindow: number;
  endsOn: string | null;
};

export type SchedulePickerValue = {
  days: number[];
  windows: number[];
  postsPerWindow: number;
  endsOn: string | null;
};

export const EMPTY_SCHEDULE: SchedulePickerValue = {
  days: [],
  windows: [],
  postsPerWindow: 1,
  endsOn: null,
} as const;


export type ProfileData = {
  id: string;
  email: string;
  fullName: string;
  headline: string | null;
  phone: string | null;
  bio: string | null;
  avatarUrl: string | null;
  bannerUrl: string | null;
  socials: SocialLink[];
};

export type ProfileUpdate = {
  fullName: string;
  headline: string | null;
  phone: string | null;
  bio: string | null;
  socials: SocialLink[];
};


// ---------------------------------------------------------------------------------------------------------------------------------------------------


// ---------------------------------------------------------------------------------------------------------------------------------------------------
export type Phase = "checking" | "splash" | "done";
export type Seen = "unknown" | "seen" | "unseen";
export type PublishResult = | { ok: true, postId: string} | { ok: false, error: string};
export type PageAuth = { pageId: string; token: string };
export type Content = { message: string; imageUrl?: string | null };
export const FACEBOOK_SCOPES = ["pages_show_list","pages_manage_posts","pages_read_engagement","pages_manage_metadata",];
export type PublishJobResult = | { ok: true, jobId: string, postId: string} | { ok: false, error: string, jobId?: string};
export type PublishApiResult = | { ok: true; jobId: string; postId: string } | { ok: false; error: string };
export type PostContent = { message: string; imageUrls?: string[] };
export type GraphResponse = | { ok: true; json: { id?: string; post_id?: string } } | { ok: false; error: string }
export type Done = { ok: true } | { ok: false; error: string };
export type EditSchedule = Pick<NewSchedule, "caption" | "days" | "windows" | "postsPerWindow" | "endsOn">;


// ---------------------------------------------------------------------------------------------------------------------------------------------------




// ---------------------------------------------------------------------------------------------------------------------------------------------------
export const ConnectionMessagesError: Record<string, string> = {
  denied: "Facebook connection was cancelled.",
  invalid_state: "The connection expired. Please try again.",
  no_pages: "No Pages found. Tick your Page in the Facebook dialog and make sure you can post on it.",
  connect_failed: "Could not connect Facebook. Please try again.",
} as const;

export const statusStyle: Record<string, string> = {
  published: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  publishing: "bg-amber-100 text-amber-800",
  scheduled: "bg-blue-100 text-blue-800",
  draft: "bg-muted text-muted-foreground",
} as const;

export const fieldClass = "w-full rounded-md border border-input bg-transparent px-3 text-sm outline-none transition-colors focus:border-(--electric) focus:ring-1 focus:ring-(--electric) disabled:opacity-50" as const;

// ---------------------------------------------------------------------------------------------------------------------------------------------------

