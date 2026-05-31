// Task 1 — Read JSON file and return parsed data
const fsPromises = require('fs/promises');

async function readJSON(filePath) {
    try {
        const data = await fsPromises.readFile(filePath, 'utf8');
        const parsed = JSON.parse(data);
        return parsed;
    } catch (err) {
        console.error('Error reading JSON:', err.message);
    }
}

// test it
async function main() {
    const data = await readJSON('./task1.json');
    console.log('Parsed JSON:', data);
    console.log('First user:', data.users[0]);
    console.log('All users:', data.users);
}

main();