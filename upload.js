// Upload using basic node code
const fs = require("fs");
const http = require("http");
const path = require("path");

// create upload folder

if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

const server = http.createServer((req, res) => {
  // upload file
  if (req.method === "POST" && req.url === "/upload") {
    const fileName = req.headers["file-name"] || "uploaded-file.txt";
    const filePath = path.join(__dirname, "uploads", fileName);

    // pipe request stream directly to file
    const writeStream = fs.createWriteStream(filePath);
    req.pipe(writeStream);

    writeStream.on("finish", () => {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "File uploaded!", fileName }));
    });
    writeStream.on("error", (err) => {
      res.writeHead(500, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "Upload failed", error: err.message }));
    });
  }

  // download file
  else if (req.method === "GET" && req.url.startsWith("/download/")) {
    const fileName = req.url.split("/")[2];
    const filePath = path.join(__dirname, "uploads", fileName);

    // check file exists
    if (!fs.existsSync(filePath)) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "File not found" }));
      return;
    }

    // get file size for Content-Length header
    const stat = fs.statSync(filePath);
    res.writeHead(200, {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename=${fileName}`,
      "Content-Length": stat.size,
    });

    // stream file to response
    const readStream = fs.createReadStream(filePath);
    readStream.pipe(res);
  } else {
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(3000, () => console.log("server running on port 3000"));
