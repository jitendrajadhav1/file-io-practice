
### File I/O - file create, read, upload, download, delete


### Practice Tasks:
1. Create a function that reads a JSON file and returns parsed data
2. Create a function that writes logs to a file with timestamps
3. Create a function that copies a file using streams
    # Why streams for copying?
    # Without streams (readFile + writeFile)
        → entire file loaded into RAM first
        → 1GB file = 1GB RAM usage

    # With streams (pipe)
        → chunks flow directly from read to write
        → 1GB file = tiny RAM usage
        → much faster for large files
4. Create a function that lists all .js files in a directory
    # Key concepts here:
    readdir()        → lists files in ONE directory
    stat()           → gets file info (size, type, dates)
    isDirectory()    → checks if item is folder
    Recursion        → function calls itself for subfolders
    path.extname()   → gets file extension (.js, .txt etc)
5. Build a simple file server that serves files from a folder
    # Key concepts here:
        MIME types       → tells browser how to handle the file
        path.join()      → builds safe file paths
        fsPromises.access() → checks if file exists
        streams + pipe   → efficient file serving
        404 handling     → graceful error pages
        Content-Length   → tells browser file size upfront


### Interview Questions:
## Q: What is the difference between fs.readFile and fs.createReadStream?
"fs.readFile loads the entire file into memory before processing — bad for large files. fs.createReadStream reads the file in small chunks, keeping memory usage constant regardless of file size. For large files always use streams."

## Q: What is the path module and why use it instead of string concatenation?
"The path module handles file paths correctly across different operating systems. On Windows paths use \ but on Mac/Linux they use /. path.join() automatically uses the correct separator. String concatenation breaks cross-platform compatibility."

## Q: What is __dirname and __filename?
"__dirname is the absolute path of the current file's directory. __filename is the absolute path of the current file. They're used to build reliable file paths that work regardless of where the script is run from."

## Q: What is the difference between fs callbacks and fs/promises?
"fs uses Node.js callbacks — error first pattern (err, data). fs/promises returns Promises — can be used with async/await for cleaner code. Both do the same thing, promises are just more modern and readable."

## Q: Why should you use streams for file uploads?
"Without streams, the entire file must be loaded into RAM before processing. A 1GB upload would use 1GB of RAM per request. With streams, data is processed chunk by chunk — RAM usage stays tiny regardless of file size."

## Q: What does recursive: true do in fs.mkdir?
"It creates all parent directories if they don't exist, like mkdir -p in Linux. Without it, trying to create a nested directory whose parent doesn't exist throws an error."