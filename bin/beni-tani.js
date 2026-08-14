#!/usr/bin/env node
// Beni Tanı (BT) girişi:
//   beni-tani            → yerel arayüzü açar (profil, defter, bağlantı)
//   beni-tani mcp        → MCP sunucusu (Claude bu kipte kendisi başlatır)
//   beni-tani --port N   → arayüzü N portunda aç
//   beni-tani --no-open  → tarayıcıyı kendiliğinden açma
const args = process.argv.slice(2);

if (args[0] === "mcp") {
  const { startMcpServer } = await import("../src/mcp.js");
  await startMcpServer();
} else {
  const { startServer, DEFAULT_PORT } = await import("../src/server.js");
  const portIdx = args.indexOf("--port");
  const port = portIdx !== -1 ? Number(args[portIdx + 1]) : DEFAULT_PORT;
  const open = !args.includes("--no-open");
  await startServer({ port: Number.isFinite(port) ? port : DEFAULT_PORT, open });
}
