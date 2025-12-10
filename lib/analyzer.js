/**
 * Parse a CSV line into weather data
 */
function parseLine(line) {
    // Skip headers and empty lines
    if (!line.trim() || line.startsWith('PKT') || line.startsWith('GST')) {
        return null;
    }

    const parts = line.split(',');
    const dateStr = parts[0];
    const dateParts = dateStr.split('-');

    // Validate date
    if (dateParts.length !== 3) return null;

    const year = parseInt(dateParts[0]);
    const month = parseInt(dateParts[1]);
    const day = dateParts[2].padStart(2, '0');

    if (isNaN(year) || isNaN(month)) return null;

    return {
        date: dateStr,
        year,
        month,
        day,
        maxTemp: parseFloat(parts[1]),
        minTemp: parseFloat(parts[3]),
        humidity: parseFloat(parts[7])
    };
}

/**
 * Analyze yearly data
 */
function createYearlyAnalyzer() {
    const data = {
        highest: { temp: -Infinity, date: '' },
        lowest: { temp: Infinity, date: '' },
        mostHumid: { humidity: -Infinity, date: '' }
    };

    return {
        process: (weatherData, targetYear) => {
            if (!weatherData || weatherData.year !== targetYear) return;

            if (!isNaN(weatherData.maxTemp) && weatherData.maxTemp > data.highest.temp) {
                data.highest = { temp: weatherData.maxTemp, date: weatherData.date };
            }
            if (!isNaN(weatherData.minTemp) && weatherData.minTemp < data.lowest.temp) {
                data.lowest = { temp: weatherData.minTemp, date: weatherData.date };
            }
            if (!isNaN(weatherData.humidity) && weatherData.humidity > data.mostHumid.humidity) {
                data.mostHumid = { humidity: weatherData.humidity, date: weatherData.date };
            }
        },
        getResults: () => data
    };
}

/**
 * Analyze monthly averages
 */
function createAverageAnalyzer() {
    const sums = { maxTemp: 0, minTemp: 0, humidity: 0 };
    const counts = { maxTemp: 0, minTemp: 0, humidity: 0 };

    return {
        process: (weatherData, targetYear, targetMonth) => {
            if (!weatherData || weatherData.year !== targetYear || weatherData.month !== targetMonth) {
                return;
            }

            if (!isNaN(weatherData.maxTemp)) {
                sums.maxTemp += weatherData.maxTemp;
                counts.maxTemp++;
            }
            if (!isNaN(weatherData.minTemp)) {
                sums.minTemp += weatherData.minTemp;
                counts.minTemp++;
            }
            if (!isNaN(weatherData.humidity)) {
                sums.humidity += weatherData.humidity;
                counts.humidity++;
            }
        },
        getResults: () => ({
            avgMax: Math.round(sums.maxTemp / counts.maxTemp),
            avgMin: Math.round(sums.minTemp / counts.minTemp),
            avgHumidity: Math.round(sums.humidity / counts.humidity)
        })
    };
}

/**
 * Analyze chart data
 */
function createChartAnalyzer() {
    const dailyTemps = {};

    return {
        process: (weatherData, targetYear, targetMonth) => {
            if (!weatherData || weatherData.year !== targetYear || weatherData.month !== targetMonth) {
                return;
            }

            const day = weatherData.day;
            if (!dailyTemps[day]) {
                dailyTemps[day] = { max: -Infinity, min: Infinity };
            }

            if (!isNaN(weatherData.maxTemp) && weatherData.maxTemp > dailyTemps[day].max) {
                dailyTemps[day].max = weatherData.maxTemp;
            }
            if (!isNaN(weatherData.minTemp) && weatherData.minTemp < dailyTemps[day].min) {
                dailyTemps[day].min = weatherData.minTemp;
            }
        },
        getResults: () => {
            const sorted = {};
            Object.keys(dailyTemps)
                .sort()
                .forEach(day => {
                    if (dailyTemps[day].max !== -Infinity && dailyTemps[day].min !== Infinity) {
                        sorted[day] = dailyTemps[day];
                    }
                });
            return sorted;
        }
    };
}

module.exports = {
    parseLine,
    createYearlyAnalyzer,
    createAverageAnalyzer,
    createChartAnalyzer
};