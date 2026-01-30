import { serve } from "inngest/next";
import { inngest } from "@workspace/ai";

// Create an API that serves zero functions, just for the client to exist in Next.js context
// or to trigger events.
// The Worker handles the actual processing.
export const { GET, POST, PUT } = serve({
    client: inngest,
    functions: [], // No functions here, all in Worker
});
