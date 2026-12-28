import { createServer } from "node:http";
import handler from "serve-handler";

createServer((request, response) =>
  handler(request, response, {
    public: "out",
    directoryListing: false,
    cleanUrls: true,
    trailingSlash: true,
  }),
).listen(3010, "127.0.0.1");
