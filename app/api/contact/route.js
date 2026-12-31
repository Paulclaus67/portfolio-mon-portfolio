import { createHandler } from "./handler.mjs";

export const POST = createHandler({
  id: process.env.FORMSPREE_FORM_ID,
  vercel: process.env.VERCEL === "1",
});
