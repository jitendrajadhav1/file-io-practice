// Task 2 — Write Logs to a File with Timestamps

const fsPromises = require('fs/promises');
const fs = require('fs');
const path = require('path');

async function writeLog(message, level = 'INFO') {
    try {
        // create logs folder if not exists
        if (!fs.existsSync('logs')) {
            await fsPromises.mkdir('logs');
        }

        // format timestamp
        const timestamp = new Date().toISOString();
        // → 2024-01-15T10:30:00.000Z

        // format log line
        const logLine = `[${timestamp}] [${level}] ${message}\n`;

        // append to log file
        const logPath = path.join(__dirname, 'logs', 'app.log');
        await fsPromises.appendFile(logPath, logLine);

        console.log('Log written:', logLine.trim());

    } catch (err) {
        console.error('Error writing log:', err.message);
    }
}

// test it
async function main() {
    await writeLog('Server started');
    await writeLog('User logged in', 'INFO');
    await writeLog('Invalid password attempt', 'WARN');
    await writeLog('Database connection failed', 'ERROR');
    await writeLog('File not found', 'ERROR');
}

main();