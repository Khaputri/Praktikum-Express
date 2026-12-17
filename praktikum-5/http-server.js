const http = require("http");

const server = http.createServer(function (req, res) {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end("Halo dari server Node.js!");
});

server.listen(3000, function () {
  console.log("Server berjalan di http://localhost:3000");
});