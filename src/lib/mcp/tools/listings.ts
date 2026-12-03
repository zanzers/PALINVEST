import "server-only";
import { json, listMyListings, McpServer, z } from "../mcpImports";


export function registerListingTools(server: McpServer, userId: string){

    server.registerTool(
        "list_listings",
        {
            title: "List my Listings",
            description: "List the user's property listings. Use a listing's id when scheduling a post.",
            inputSchema: z.object({}),
            annotations: { readOnlyHint: true},
        },
        async () => {
            const listings = await listMyListings(userId);
            return json(
                listings.map((l) => ({
                    id: l.id,
                    code: l.code,
                    title: l.title,
                    status: l.status,
                    imageCount: l.imageUrls.length,
                })),
            );
        },
    );
}



