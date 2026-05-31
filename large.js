const fs = require("fs");

// create large file
fs.writeFileSync("large.txt", "Hello World\n".repeat(100000));

// BAD way - loads entire file into ram
fs.readFile("large.txt", "utf8", (err, data) => {
  console.log("File size in memory", Buffer.byteLength(data), "bytes");
});

// Good way - stream chunks

const readStream = fs.createReadStream("large.txt", {
  encoding: "utf8",
  highWaterMark: 1024, // chunk size : 1KB at a time
});

let chunkCount = 0;
readStream.on("data", (chunk) => {
  chunkCount++;
  console.log(`Chunk ${chunkCount}: ${chunk.length} bytes`);
});
readStream.on("end", () => {
  console.log(`Done! Total chunks: ${chunkCount}`);
});
readStream.on("error", () => {
  console.log("Error:", error);
});
