import { op } from "@txco/op";
import { greet } from "./greet.mjs";
// op://hello: what src/routes/api/hello/+server.js did.
export default op(async ({ input }) => {
  const q = input?._txc?.web?.req?.url?.query ?? {};
  const name = Array.isArray(q.name) ? q.name[0] : q.name;
  return { _hello: { body: JSON.stringify(greet(name)) } };
});
