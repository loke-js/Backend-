import * as http from "http";
import { URL } from "url";

const server = http.createServer(async (req, res) => {
  console.log(req.url);
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  const method = req.method;

  // Body parser
  let body = "";
  req.on("data", chunk => body += chunk);

  await new Promise(resolve => req.on("end", resolve));

  if (body) {
    try { body = JSON.parse(body); }
    catch { body = null; }
  }

  // Routes
  if (method === "GET" && pathname === "/users") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify([{ id: 1, name: "Loki" }]));
  }

  if (method === "POST" && pathname === "/users") {
    res.writeHead(201, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ message: "User created", body }));
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Route not found");
});

server.listen(3000, () => console.log("Server running on 3000"));
