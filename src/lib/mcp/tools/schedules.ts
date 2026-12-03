import "server-only";
import { buildCaption, createSchedule, describeDays, describeWindows, fail, json, listMyListings, listSchedules, MAX_POST_IMAGES, MAX_POSTS_PER_WINDOW, McpServer, scheduleSchema, WINDOW_HOURS, WINDOWS, z } from "../mcpImports";


const windowHelp = WINDOWS.map((w) => `${w.start} = ${w.label} ${w.period}`).join(", ");

export function registerScheduleTools(server: McpServer, userId: string) {
  server.registerTool(
    "list_schedules",
    {
      title: "List saved schedules",
      description: "List the user's recurring posting schedules.",
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true },
    },
    async () => {
      const schedules = await listSchedules(userId);
      return json(
        schedules.map((s) => ({
          id: s.id,
          listing: s.listingTitle,
          page: s.accountName,
          days: describeDays(s.days),
          windows: describeWindows(s.windows),
          postsPerWindow: s.postsPerWindow,
          endsOn: s.endsOn,
          active: s.active,
        })),
      );
    },
  );

  server.registerTool(
    "create_schedule",
    {
      title: "Create a posting schedule",
      description:
        "Create a recurring schedule that PUBLICLY posts a listing to a connected Facebook Page. " +
        "Before calling this, confirm the listing, Page, days, time windows, posts per window and end date with the user. " +
        "Posts are placed at random times inside each window, in Philippine time.",
      inputSchema: z.object({
        listingId: z.string().uuid().describe("Listing id from list_listings"),
        accountId: z.string().uuid().describe("Page id from list_facebook_pages"),
        caption: z
          .string()
          .max(5000)
          .optional()
          .describe("Post text. Leave out to use the default caption built from the listing."),
        days: z
          .array(z.number().int().min(0).max(6))
          .min(1)
          .describe("Days of the week: 0 = Sunday, 1 = Monday ... 6 = Saturday"),
        windows: z
          .array(z.number().int())
          .min(1)
          .describe(`Window start hours (Philippine time), each ${WINDOW_HOURS} hours long: ${windowHelp}`),
        postsPerWindow: z.number().int().min(1).max(MAX_POSTS_PER_WINDOW).default(1),
        endsOn: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .optional()
          .describe("Last date, YYYY-MM-DD. Leave out to run until cancelled."),
      }),
    },
    async (args) => {
      const listing = (await listMyListings(userId)).find((l) => l.id === args.listingId);
      if (!listing) return fail("Listing not found.");


      const parsed = scheduleSchema.safeParse({
        listingId: args.listingId,
        accountId: args.accountId,
        caption: args.caption ?? buildCaption(listing),
        imageUrls: listing.imageUrls.slice(0, MAX_POST_IMAGES),
        days: args.days,
        windows: args.windows,
        postsPerWindow: args.postsPerWindow,
        endsOn: args.endsOn ?? null,
      });
      if (!parsed.success) {
        return fail(parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
      }

      const result = await createSchedule(userId, parsed.data);
      if (!result.ok) return fail(result.error);

      return json({
        ok: true,
        scheduleId: result.id,
        listing: listing.title,
        days: describeDays(parsed.data.days),
        windows: describeWindows(parsed.data.windows),
        postsPerWindow: parsed.data.postsPerWindow,
        endsOn: parsed.data.endsOn,
      });
    },
  );
}