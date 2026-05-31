// Task 3 — Copy a File Using Streams

const fs = require('fs');
const path = require('path');

function copyFile(sourcePath, destinationPath) {
    return new Promise((resolve, reject) => {

        // create read stream from source
        const readStream = fs.createReadStream(sourcePath);

        // create write stream to destination
        const writeStream = fs.createWriteStream(destinationPath);

        // pipe read stream into write stream
        readStream.pipe(writeStream);

        // listen for finish event
        writeStream.on('finish', () => {
            console.log(`✅ File copied!`);
            console.log(`   From: ${sourcePath}`);
            console.log(`   To:   ${destinationPath}`);
            resolve();
        });

        // listen for errors
        readStream.on('error', (err) => {
            console.error('Read error:', err.message);
            reject(err);
        });

        writeStream.on('error', (err) => {
            console.error('Write error:', err.message);
            reject(err);
        });
    });
}

// test it
async function main() {
    // create a test file first
    fs.writeFileSync('source.txt', 'This is source file content!\nLine 2\nLine 3');

    // copy it
    await copyFile('./source.txt', './destination.txt');

    // verify by reading both
    const source = fs.readFileSync('source.txt', 'utf8');
    const destination = fs.readFileSync('destination.txt', 'utf8');

    console.log('\nSource contents:', source);
    console.log('Destination contents:', destination);
    console.log('Files match:', source === destination);
}

main();