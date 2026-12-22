import { createServer } from "node:http";
import { readdir, readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("./public/", import.meta.url));
const port = Number(process.argv[2] ?? 8765);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".mp3": "audio/mpeg",
};

// Only serve regular site files. Ignore hidden files, links and the repository root.
const files = new Map();
async function indexFiles(folder, prefix) {
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const path = join(folder, entry.name);
    const route = prefix + entry.name;
    if (entry.isDirectory()) {
      await indexFiles(path, route + "/");
    } else if (entry.isFile() && types[extname(entry.name)]) {
      files.set(route, path);
    }
  }
}
await indexFiles(root, "/");
files.set("/", files.get("/index.html"));

// The project's _headers file has one rule for all site paths.
const rules = await readFile(join(root, "_headers"), "utf8");
const headers = Object.fromEntries(
  Array.from(rules.matchAll(/^[ \t]+([\w-]+):[ \t]*(.+)$/gm), match => [match[1], match[2]])
);

function sendAudio(request, response, data) {
  response.setHeader("Accept-Ranges", "bytes");
  const range = request.headers.range;
  if (!range) return response.end(data);
  const match = /^bytes=(\d+)-(\d*)$/.exec(range);
  const start = match ? Number(match[1]) : data.length;
  const end = match?.[2] ? Math.min(Number(match[2]), data.length - 1) : data.length - 1;
  if (start > end) {
    return response.writeHead(416, { "Content-Range": "bytes */" + data.length }).end();
  }
  response.writeHead(206, {
    "Content-Range": "bytes " + start + "-" + end + "/" + data.length,
    "Content-Length": end - start + 1,
  });
  response.end(data.subarray(start, end + 1));
}

createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return response.writeHead(405, { Allow: "GET, HEAD" }).end();
  }
  let route;
  try {
    route = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    return response.writeHead(400).end();
  }
  const path = files.get(route);
  if (!path) return response.writeHead(404).end("Not found");
  try {
    const data = await readFile(path);
    for (const [name, value] of Object.entries(headers)) response.setHeader(name, value);
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("Content-Type", types[extname(path)]);
    if (extname(path) === ".mp3") return sendAudio(request, response, data);
    response.setHeader("Content-Length", data.length);
    response.end(data);
  } catch {
    response.writeHead(500).end("Could not read site file");
  }
}).listen(port, "127.0.0.1", () => {
  console.log("http://127.0.0.1:" + port + "/");
});
