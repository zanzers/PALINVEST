import "server-only";
import { json, listAccounts, McpServer, z } from "../mcpImports";



export function registerPageTools(server: McpServer, userId: string){
    server.registerTool(
        "list_facebook_pages",
        {
            title: "List connected Facebook Pages",
            description: "List the Facebook Pages the user has connected. Use a Page's id when scheduling.",
            inputSchema: z.object({}),
            annotations: { readOnlyHint: true},
        },
        async () => {
            const accounts = await listAccounts(userId);
            return json(
                accounts.filter((a) => a.platform === "facebook").map((a) => ({ id: a.id, name: a.name, status: a.status})),
            );
        }
    );
}