const fs = require('fs');
const readline = require('readline');
const path = require('path');

/**
 * Process all files in a folder
 */
async function processFiles(folderPath, onLine) {
    const files = fs.readdirSync(folderPath)
        .filter(file => file.endsWith('.txt'));

    for (const file of files) {
        const filePath = path.join(folderPath, file);
        await processFile(filePath, onLine);
    }
}

/**
 * Process a single file line by line
 */
async function processFile(filePath, onLine) {
    const fileStream = fs.createReadStream(filePath);
    const rl = readline.createInterface({
        input: fileStream,
        crlfDelay: Infinity
    });

    for await (const line of rl) {
        await onLine(line, filePath);
    }
}

module.exports = { processFiles };