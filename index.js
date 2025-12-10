const { processFiles } = require('./lib/fileReader');
const {
    parseLine,
    createYearlyAnalyzer,
    createAverageAnalyzer,
    createChartAnalyzer
} = require('./lib/analyzer');
const { displayYearly, displayAverage, displayChart } = require('./lib/display');

// Parse command line arguments
const flag = process.argv[2];
const dateInput = process.argv[3];
const folderPath = process.argv[4];
const bonusFlag = process.argv[5];

// Validate
if (!flag || !dateInput || !folderPath) {
    console.log('Usage:');
    console.log('  node index.js -e <year> <folder>');
    console.log('  node index.js -a <year/month> <folder>');
    console.log('  node index.js -c <year/month> <folder> [--bonus]');
    process.exit(1);
}

// Parse date
let year, month = null;
if (dateInput.includes('/')) {
    [year, month] = dateInput.split('/').map(Number);
} else {
    year = parseInt(dateInput);
}

// Run analysis
async function main() {
    try {
        if (flag === '-e') {
            // Yearly
            const analyzer = createYearlyAnalyzer();
            await processFiles(folderPath, async (line) => {
                const data = parseLine(line);
                analyzer.process(data, year);
            });
            displayYearly(analyzer.getResults());

        } else if (flag === '-a') {
            // Average
            if (!month) throw new Error('-a requires year/month format');
            const analyzer = createAverageAnalyzer();
            await processFiles(folderPath, async (line) => {
                const data = parseLine(line);
                analyzer.process(data, year, month);
            });
            displayAverage(analyzer.getResults());

        } else if (flag === '-c') {
            // Chart
            if (!month) throw new Error('-c requires year/month format');
            const analyzer = createChartAnalyzer();
            await processFiles(folderPath, async (line) => {
                const data = parseLine(line);
                analyzer.process(data, year, month);
            });
            displayChart(analyzer.getResults(), year, month, bonusFlag === '--bonus');

        } else {
            throw new Error(`Invalid flag: ${flag}`);
        }
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

main();