import { httpRouter } from "convex/server";

const http = httpRouter();

// Add custom HTTP endpoints here if needed
// Example:
// http.route({
//   path: "/webhook/pms-sync",
//   method: "POST",
//   handler: httpAction(async (ctx, req) => {
//     // Handle PMS webhook
//   }),
// });

export default http;
