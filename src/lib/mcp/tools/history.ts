import "server-only";

import { formatManila, json, McpServer,  z, listPublishJobs } from "../mcpImports";


export function registerHistoryTools(server: McpServer, userId: string) {
  server.registerTool(
    "list_recent_posts",
    {
      title: "List recent posts",
      description: "List recently published or failed posts.",
      inputSchema: z.object({ limit: z.number().int().min(1).max(25).default(10) }),
      annotations: { readOnlyHint: true },
    },
    async ({ limit }) => {
      const jobs = await listPublishJobs(userId);
      return json(
        jobs.slice(0, limit).map((j) => ({
          status: j.status,
          page: j.accountName,
          when: formatManila(j.publishedAt ?? j.createdAt),
          captionPreview: j.caption.slice(0, 80),
          error: j.error,
        })),
      );
    },
  );
}