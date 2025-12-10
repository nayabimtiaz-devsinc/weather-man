const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const COLORS = {
    red: '\x1b[31m',
    blue: '\x1b[34m',
    reset: '\x1b[0m'
};

/**
 * Format date string
 */
function formatDate(dateStr) {
    const parts = dateStr.split('-');
    const month = MONTHS[parseInt(parts[1]) - 1];
    const day = parseInt(parts[2]);
    return `${month} ${day}`;
}

/**
 * Display yearly results
 */
function displayYearly(results) {
    console.log(`Highest: ${results.highest.temp}C on ${formatDate(results.highest.date)}`);
    console.log(`Lowest: ${results.lowest.temp}C on ${formatDate(results.lowest.date)}`);
    console.log(`Humid: ${results.mostHumid.humidity}% on ${formatDate(results.mostHumid.date)}`);
}

/**
 * Display average results
 */
function displayAverage(results) {
    console.log(`Highest Average: ${results.avgMax}C`);
    console.log(`Lowest Average: ${results.avgMin}C`);
    console.log(`Average Humidity: ${results.avgHumidity}%`);
}

/**
 * Display chart
 */
function displayChart(dailyData, year, month, bonus = false) {
    console.log(`${MONTHS[month - 1]} ${year}`);

    for (const day in dailyData) {
        const { max, min } = dailyData[day];

        if (bonus) {
            // Bonus: combined bar
            const minPortion = Math.round(min);
            const maxPortion = Math.round(max) - minPortion;
            const blueBars = '+'.repeat(minPortion);
            const redBars = '+'.repeat(maxPortion);
            console.log(
                `${day} ${COLORS.blue}${blueBars}${COLORS.red}${redBars}${COLORS.reset} ` +
                `${Math.round(min)}C - ${Math.round(max)}C`
            );
        } else {
            // Regular: two bars
            const maxBars = '+'.repeat(Math.round(max));
            const minBars = '+'.repeat(Math.round(min));
            console.log(`${day} ${COLORS.red}${maxBars}${COLORS.reset} ${Math.round(max)}C`);
            console.log(`${day} ${COLORS.blue}${minBars}${COLORS.reset} ${Math.round(min)}C`);
        }
    }
}

module.exports = {
    displayYearly,
    displayAverage,
    displayChart
};