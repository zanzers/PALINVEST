import "server-only";
import { McpServer, registerHistoryTools, registerListingTools, registerPageTools, registerQueueTools, registerScheduleTools } from "./mcpImports";

export function createPalinvestServer(userId: string){
    const server = new McpServer({ name: "palinvest", version: "0.1.0"});

   registerListingTools(server, userId);
   registerPageTools(server, userId);
   registerScheduleTools(server, userId);
   registerQueueTools(server, userId);
   registerHistoryTools(server, userId);

   return server;
}



