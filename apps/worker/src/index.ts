import { serve } from "inngest/node";
import { inngest } from "@workspace/ai";
import { helloWorld } from "./functions/hello";
import { embedKnowledge } from "./functions/embedKnowledge";
import * as dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

import { createServer } from "http";

const handler = serve({
    client: inngest,
    functions: [helloWorld, embedKnowledge],
});

console.log("🚀 ZapAutoBot Worker started on http://localhost:4000");

// Inngest serve starts a server on port 4000 by default (or PORT env)
createServer(handler).listen(4000);
