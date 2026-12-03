import { createPalinvestServer } from "@/lib/mcp/createServer";
import { createMcpHandler } from "@modelcontextprotocol/server";
import { fromSupabaseUrl, withOAuthProtectedResource, withSupabase } from "@supabase/server";


export const dynamic = "force-dynamic";


const handler = withOAuthProtectedResource(
    {
        resourceServer: `${process.env.APP_URL}/api/mcp`,
        authorizationServer: fromSupabaseUrl(process.env.SUPABASE_URL!),
    },
    withSupabase({ auth: "user"}, async (_req, { userClaims}) => {

        if(!userClaims) return new Response("Unauthorized", { status: 401 });

        const mcp = createMcpHandler(() => createPalinvestServer(userClaims.id));
        return mcp.fetch(_req);
        
    }),
);

const route = (req: Request) => handler(req);

export { route as GET, route as POST, route as PUT, route as DELETE };