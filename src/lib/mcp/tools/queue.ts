import "server-only";

import { formatManila,  fail, json, listUpcomingJobs, McpServer,  z, cancelScheduledJob } from "../mcpImports";



export function registerQueueTools(server: McpServer, userId: string) {
  server.registerTool(
    "list_queue",
    {
      title: "List queued posts",
      description: "List posts waiting to be published, with their Philippine-time publish times.",
      inputSchema: z.object({}),
      annotations: { readOnlyHint: true },
    },
    async () => {
      const queue = await listUpcomingJobs(userId);
      return json(
        queue.map((j) => ({
          id: j.id,
          listing: j.listingTitle,
          page: j.accountName,
          scheduledFor: formatManila(j.scheduledAt),
        })),
      );
    },
  );

  server.registerTool(
    "cancel_queued_post",
    {
      title: "Cancel a queued post",
      description:
        "Cancel one queued post (id from list_queue). The schedule keeps running for its other slots. " +
        "Confirm with the user first.",
      inputSchema: z.object({ jobId: z.string().uuid() }),
      annotations: { destructiveHint: true },
    },
    async ({ jobId }) => {
      const result = await cancelScheduledJob(userId, jobId);
      return result.ok ? json({ ok: true }) : fail(result.error);
    },
  );
}