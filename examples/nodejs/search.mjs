// Search Watches – Node.js example (Node 18+, ES module)
// Usage: WATCHLOG_API_KEY=your-key node search.mjs

const headers = { Authorization: `Bearer ${process.env.WATCHLOG_API_KEY}`, "Content-Type": "application/json" };

const params = new URLSearchParams({
  "query": "submariner",
  "marketplace": "com",
});
const response = await fetch(`https://www.watchlog.dev/api/v1/search?${params}`, { headers });
if (!response.ok) {
  console.error(`HTTP ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
