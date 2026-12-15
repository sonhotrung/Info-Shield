const http = require("http");

function handleRequest(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");

  if (req.url === "/api/health" && req.method === "GET") {
    res.writeHead(200);
    res.end(
      JSON.stringify({
        status: "ok",
        service: "info-shield-backend",
        timestamp: new Date().toISOString(),
      })
    );
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Endpoint not found" }));
}

if (require.main === module) {
  const port = process.env.PORT || 5000;
  http.createServer(handleRequest).listen(port, () => {
    console.log(`Info Shield Backend running on http://localhost:${port}`);
  });
}

module.exports = handleRequest;
