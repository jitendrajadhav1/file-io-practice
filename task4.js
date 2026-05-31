// List All .js Files in a Directory

const fsPromises = require('fs/promises');
const path = require('path');

async function listJSFiles(dirPath) {
    try {
        // read all files in directory
        const files = await fsPromises.readdir(dirPath);

        // filter only .js files
        const jsFiles = files.filter(file => path.extname(file) === '.js');

        console.log(`📁 Directory: ${dirPath}`);
        console.log(`📄 Total files: ${files.length}`);
        console.log(`📄 JS files found: ${jsFiles.length}`);
        console.log('─────────────────────────────');

        // print each file with its size
        for (const file of jsFiles) {
            const filePath = path.join(dirPath, file);
            const stats = await fsPromises.stat(filePath);
            console.log(`   ${file} → ${stats.size} bytes`);
        }

        return jsFiles;

    } catch (err) {
        console.error('Error reading directory:', err.message);
    }
}

// bonus - recursive version (searches subfolders too)
async function listJSFilesRecursive(dirPath, results = []) {
    try {
        const files = await fsPromises.readdir(dirPath);

        for (const file of files) {
            const filePath = path.join(dirPath, file);
            const stats = await fsPromises.stat(filePath);

            if (stats.isDirectory()) {
                // if folder → go inside recursively
                await listJSFilesRecursive(filePath, results);
            } else if (path.extname(file) === '.js') {
                // if .js file → add to results
                results.push(filePath);
            }
        }

        return results;

    } catch (err) {
        console.error('Error:', err.message);
    }
}

// test it
async function main() {
    console.log('=== Simple Version ===');
    await listJSFiles('./');

    console.log('\n=== Recursive Version ===');
    const allJSFiles = await listJSFilesRecursive('./');
    console.log('All JS files found:');
    allJSFiles.forEach(file => console.log(`   ${file}`));
    console.log(`\nTotal: ${allJSFiles.length} JS files`);
}

main();