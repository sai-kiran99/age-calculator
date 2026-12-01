/**
 * Age Calculator API - Vedic Astrology Calculations
 *
 * A standalone module for calculating age and Vedic astrology data.
 * Can be used in Node.js, browsers, or any JavaScript environment.
 *
 * Usage:
 *   import { calculateAge, calculateNakshatra, calculateRashi } from './age-calculator-api.js';
 *   const result = calculateAge({ birthDate: '1990-05-15', birthTime: '14:30' });
 */

// ============================================
// CORE UTILITIES
// ============================================

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Nakshatra data (27 lunar mansions)
const NAKSHATRAS = [
    { name: 'Ashwini', lord: 'Ketu', symbol: '🐴', degrees: '0°00\' - 13°20\'', luckyNumber: 1, color: 'Red', gemstone: 'Ruby' },
    { name: 'Bharani', lord: 'Venus', symbol: '🌰', degrees: '13°20\' - 26°40\'', luckyNumber: 2, color: 'Blood Red', gemstone: 'Ruby' },
    { name: 'Krittika', lord: 'Sun', symbol: '🔪', degrees: '26°40\' - 40°00\'', luckyNumber: 3, color: 'White', gemstone: 'Ruby' },
    { name: 'Rohini', lord: 'Moon', symbol: '🚗', degrees: '40°00\' - 53°20\'', luckyNumber: 4, color: 'Yellow', gemstone: 'Pearl' },
    { name: 'Mrigashira', lord: 'Mars', symbol: '🦌', degrees: '53°20\' - 66°40\'', luckyNumber: 5, color: 'Silver', gemstone: 'Coral' },
    { name: 'Ardra', lord: 'Rahu', symbol: '💧', degrees: '66°40\' - 80°00\'', luckyNumber: 6, color: 'Green', gemstone: 'Gomed' },
    { name: 'Punarvasu', lord: 'Jupiter', symbol: '🏹', degrees: '80°00\' - 93°20\'', luckyNumber: 7, color: 'Grey', gemstone: 'Yellow Sapphire' },
    { name: 'Pushya', lord: 'Saturn', symbol: '🌸', degrees: '93°20\' - 106°40\'', luckyNumber: 8, color: 'Blue', gemstone: 'Blue Sapphire' },
    { name: 'Ashlesha', lord: 'Mercury', symbol: '🐍', degrees: '106°40\' - 120°00\'', luckyNumber: 9, color: 'Black', gemstone: 'Emerald' },
    { name: 'Magha', lord: 'Ketu', symbol: '🏠', degrees: '120°00\' - 133°20\'', luckyNumber: 10, color: 'Red', gemstone: 'Ruby' },
    { name: 'Purva Phalguni', lord: 'Venus', symbol: '🛏️', degrees: '133°20\' - 146°40\'', luckyNumber: 11, color: 'Pink', gemstone: 'Diamond' },
    { name: 'Uttara Phalguni', lord: 'Sun', symbol: '🛏️', degrees: '146°40\' - 160°00\'', luckyNumber: 12, color: 'White', gemstone: 'Ruby' },
    { name: 'Hasta', lord: 'Moon', symbol: '✋', degrees: '160°00\' - 173°20\'', luckyNumber: 13, color: 'Green', gemstone: 'Pearl' },
    { name: 'Chitra', lord: 'Mars', symbol: '💎', degrees: '173°20\' - 186°40\'', luckyNumber: 14, color: 'Red', gemstone: 'Coral' },
    { name: 'Swati', lord: 'Rahu', symbol: '🌱', degrees: '186°40\' - 200°00\'', luckyNumber: 15, color: 'Black', gemstone: 'Gomed' },
    { name: 'Vishakha', lord: 'Jupiter', symbol: '🎋', degrees: '200°00\' - 213°20\'', luckyNumber: 16, color: 'Yellow', gemstone: 'Yellow Sapphire' },
    { name: 'Anuradha', lord: 'Saturn', symbol: '🏵️', degrees: '213°20\' - 226°40\'', luckyNumber: 17, color: 'Red', gemstone: 'Blue Sapphire' },
    { name: 'Jyeshtha', lord: 'Mercury', symbol: '🏠', degrees: '226°40\' - 240°00\'', luckyNumber: 18, color: 'Cream', gemstone: 'Emerald' },
    { name: 'Mula', lord: 'Ketu', symbol: '🌿', degrees: '240°00\' - 253°20\'', luckyNumber: 19, color: 'Red', gemstone: 'Ruby' },
    { name: 'Purva Ashadha', lord: 'Venus', symbol: '🧹', degrees: '253°20\' - 266°40\'', luckyNumber: 20, color: 'Black', gemstone: 'Diamond' },
    { name: 'Uttara Ashadha', lord: 'Sun', symbol: '🏹', degrees: '266°40\' - 280°00\'', luckyNumber: 21, color: 'Blue', gemstone: 'Ruby' },
    { name: 'Shravana', lord: 'Moon', symbol: '👂', degrees: '280°00\' - 293°20\'', luckyNumber: 22, color: 'White', gemstone: 'Pearl' },
    { name: 'Dhanishta', lord: 'Mars', symbol: '🥁', degrees: '293°20\' - 306°40\'', luckyNumber: 23, color: 'Red', gemstone: 'Coral' },
    { name: 'Shatabhisha', lord: 'Rahu', symbol: '🔮', degrees: '306°40\' - 320°00\'', luckyNumber: 24, color: 'Blue', gemstone: 'Gomed' },
    { name: 'Purva Bhadrapada', lord: 'Jupiter', symbol: '🔥', degrees: '320°00\' - 333°20\'', luckyNumber: 25, color: 'Grey', gemstone: 'Yellow Sapphire' },
    { name: 'Uttara Bhadrapada', lord: 'Saturn', symbol: '🐍', degrees: '333°20\' - 346°40\'', luckyNumber: 26, color: 'Blue', gemstone: 'Blue Sapphire' },
    { name: 'Revati', lord: 'Mercury', symbol: '🐟', degrees: '346°40\' - 360°00\'', luckyNumber: 27, color: 'White', gemstone: 'Emerald' }
];

// Vedic Rashi (Zodiac signs)
const RASHIS = [
    { name: 'Mesha', english: 'Aries', symbol: '♈', element: 'Fire', quality: 'Movable', lord: 'Mars', degrees: '0° - 30°' },
    { name: 'Vrishabha', english: 'Taurus', symbol: '♉', element: 'Earth', quality: 'Fixed', lord: 'Venus', degrees: '30° - 60°' },
    { name: 'Mithuna', english: 'Gemini', symbol: '♊', element: 'Air', quality: 'Dual', lord: 'Mercury', degrees: '60° - 90°' },
    { name: 'Karka', english: 'Cancer', symbol: '♋', element: 'Water', quality: 'Movable', lord: 'Moon', degrees: '90° - 120°' },
    { name: 'Simha', english: 'Leo', symbol: '♌', element: 'Fire', quality: 'Fixed', lord: 'Sun', degrees: '120° - 150°' },
    { name: 'Kanya', english: 'Virgo', symbol: '♍', element: 'Earth', quality: 'Dual', lord: 'Mercury', degrees: '150° - 180°' },
    { name: 'Tula', english: 'Libra', symbol: '♎', element: 'Air', quality: 'Movable', lord: 'Venus', degrees: '180° - 210°' },
    { name: 'Vrishchika', english: 'Scorpio', symbol: '♏', element: 'Water', quality: 'Fixed', lord: 'Mars', degrees: '210° - 240°' },
    { name: 'Dhanu', english: 'Sagittarius', symbol: '♐', element: 'Fire', quality: 'Dual', lord: 'Jupiter', degrees: '240° - 270°' },
    { name: 'Makara', english: 'Capricorn', symbol: '♑', element: 'Earth', quality: 'Movable', lord: 'Saturn', degrees: '270° - 300°' },
    { name: 'Kumbha', english: 'Aquarius', symbol: '♒', element: 'Air', quality: 'Fixed', lord: 'Saturn', degrees: '300° - 330°' },
    { name: 'Meena', english: 'Pisces', symbol: '♓', element: 'Water', quality: 'Dual', lord: 'Jupiter', degrees: '330° - 360°' }
];

// Muhurta (planetary hours)
const MUHURTAS = ['Kali', 'Brahma', 'Deva', 'Rudra', 'Chandra', 'Vishnu', 'Shiva'];

// ============================================
// ASTRONOMICAL CALCULATIONS
// ============================================

/**
 * Calculate Julian Day Number from Date object
 * @param {Date} date - UTC date
 * @returns {number} Julian Day Number
 */
function calculateJulianDay(date) {
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    const hour = date.getUTCHours();
    const minute = date.getUTCMinutes();
    const second = date.getUTCSeconds();

    const a = Math.floor((14 - month) / 12);
    const y = year + 4800 - a;
    const m = month + 12 * a - 3;

    let jd = day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;

    const timeFraction = (hour + minute / 60 + second / 3600) / 24;

    return jd + timeFraction - 0.5;
}

/**
 * Calculate Moon's mean longitude (Meeus algorithm)
 * @param {number} jd - Julian Day
 * @returns {number} Mean longitude in degrees
 */
function calculateMoonMeanLongitude(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const L = (218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T * T * T / 538841.0 - T * T * T * T / 65194000.0) % 360;
    return L < 0 ? L + 360 : L;
}

/**
 * Calculate Moon's mean anomaly
 * @param {number} jd - Julian Day
 * @returns {number} Mean anomaly in degrees
 */
function calculateMoonMeanAnomaly(jd) {
    const T = (jd - 2451545.0) / 36525.0;
    const M = (134.9634114 + 477198.867531 * T + 0.0087414 * T * T + T * T * T / 69699.0 - T * T * T * T / 14712000.0) % 360;
    return M < 0 ? M + 360 : M;
}

/**
 * Calculate Moon's equation of center
 * @param {number} M_degrees - Mean anomaly in degrees
 * @returns {number} Equation of center in degrees
 */
function calculateMoonEquationOfCenter(M_degrees) {
    const M = M_degrees * Math.PI / 180;

    const eq = 6.288774 * Math.sin(M) +
               1.274027 * Math.sin(2 * M) +
               0.658314 * Math.sin(M - 2 * M) +
               0.213618 * Math.sin(2 * M) +
               0.185116 * Math.sin(M + 2 * M) +
               0.114332 * Math.sin(3 * M) +
               0.058793 * Math.sin(2 * M - M);

    const eq2 = 0.057212 * Math.sin(2 * M - 2 * 125.083 * Math.PI / 180) +
                0.05332 * Math.sin(M + 2 * 125.083 * Math.PI / 180) +
                0.045874 * Math.sin(2 * M - M - 2 * 125.083 * Math.PI / 180) +
                0.041024 * Math.sin(2 * M + M) +
                0.034718 * Math.sin(M - 3 * M) +
                0.030382 * Math.sin(3 * M) +
                0.015327 * Math.sin(4 * M - 2 * 125.083 * Math.PI / 180) +
                0.015327 * Math.sin(4 * M) +
                0.012528 * Math.sin(M - 4 * M) +
                0.01098 * Math.sin(3 * M - 2 * 125.083 * Math.PI / 180);

    return (eq + eq2) / 3600;
}

/**
 * Calculate Lahiri Ayanamsha
 * @param {number} jd - Julian Day
 * @returns {number} Ayanamsha in degrees
 */
function calculateAyanamsha(jd) {
    const year = 2000.0 + (jd - 2451545.0) / 365.25;
    return (23.85 + (year - 2000.0) * 0.01398) % 360;
}

/**
 * Get day of year (1-366)
 * @param {Date} date
 * @returns {number}
 */
function getDayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// ============================================
// MAIN API FUNCTIONS
// ============================================

/**
 * Calculate complete Vedic astrology data for a birth datetime
 * @param {Object} options
 * @param {string} options.birthDate - Birth date in YYYY-MM-DD format
 * @param {string} [options.birthTime='00:00'] - Birth time in HH:MM format (24-hour)
 * @param {string} [options.timezone='UTC'] - Timezone (currently only UTC supported for precision)
 * @returns {Object} Complete astrology and age data
 */
export function calculateAge(options) {
    const { birthDate, birthTime = '00:00', timezone = 'UTC' } = options;

    if (!birthDate) {
        throw new Error('birthDate is required (format: YYYY-MM-DD)');
    }

    // Parse birth datetime
    const birthDateTime = new Date(`${birthDate}T${birthTime}:00`);
    const now = new Date();

    if (birthDateTime > now) {
        throw new Error('Birth date cannot be in the future');
    }

    // Calculate age components
    const age = calculateAgeComponents(birthDateTime, now);

    // Calculate Vedic astrology
    const vedic = calculateVedicAstrology(birthDateTime);

    // Calculate next birthday
    const nextBirthday = getNextBirthday(birthDateTime, now);

    // Calculate milestones
    const milestones = calculateMilestones(birthDateTime, now);

    return {
        age,
        vedic,
        nextBirthday: formatDate(nextBirthday),
        daysUntilBirthday: Math.ceil((nextBirthday - now) / (1000 * 60 * 60 * 24)),
        milestones,
        currentTime: now.toISOString(),
        birthDateTime: birthDateTime.toISOString()
    };
}

/**
 * Calculate age components between two dates
 */
function calculateAgeComponents(birth, compare) {
    const diffMs = compare - birth;

    let years = compare.getFullYear() - birth.getFullYear();
    let months = compare.getMonth() - birth.getMonth();
    let days = compare.getDate() - birth.getDate();
    let hours = compare.getHours() - birth.getHours();
    let minutes = compare.getMinutes() - birth.getMinutes();
    let seconds = compare.getSeconds() - birth.getSeconds();

    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
        const prevMonth = new Date(compare.getFullYear(), compare.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }
    if (months < 0) { months += 12; years--; }

    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
    const totalMinutes = Math.floor(diffMs / (1000 * 60));
    const totalSeconds = Math.floor(diffMs / 1000);
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    return {
        years, months, days, hours, minutes, seconds,
        totalDays, totalWeeks, totalMonths, totalHours, totalMinutes, totalSeconds,
        formatted: `${years} years, ${months} months, ${days} days, ${hours}h ${minutes}m ${seconds}s`
    };
}

/**
 * Calculate Vedic astrology (Rashi, Nakshatra, Muhurta)
 */
function calculateVedicAstrology(birth) {
    // Calculate Rashi (based on Sun's position - simplified)
    const rashi = calculateRashi(birth);

    // Calculate Nakshatra (based on Moon's exact position)
    const nakshatra = calculateNakshatra(birth);

    // Calculate Muhurta (planetary hour)
    const muhurta = MUHURTAS[birth.getUTCHours() % 7];

    // Calculate Ayanamsha
    const jd = calculateJulianDay(birth);
    const ayanamsha = calculateAyanamsha(jd);

    return {
        rashi,
        nakshatra,
        muhurta,
        ayanamsha: Math.round(ayanamsha * 10000) / 10000,
        birthJulianDay: jd
    };
}

/**
 * Calculate Rashi (Vedic Zodiac) from birth date
 * Uses simplified Sun position calculation
 */
function calculateRashi(birth) {
    // Approximate Sun position based on day of year
    const dayOfYear = getDayOfYear(birth);
    const sunLongitude = (dayOfYear * 360 / 365.25) % 360;

    // Apply ayanamsha for sidereal
    const jd = calculateJulianDay(birth);
    const ayanamsha = calculateAyanamsha(jd);
    const siderealSun = (sunLongitude - ayanamsha + 360) % 360;

    const rashiIndex = Math.floor(siderealSun / 30);
    const rashi = RASHIS[Math.min(rashiIndex, 11)];

    return {
        name: rashi.name,
        english: rashi.english,
        symbol: rashi.symbol,
        element: rashi.element,
        quality: rashi.quality,
        lord: rashi.lord,
        degrees: rashi.degrees,
        siderealLongitude: Math.round(siderealSun * 10000) / 10000
    };
}

/**
 * Calculate Nakshatra from Moon's exact position
 */
function calculateNakshatra(birth) {
    const jd = calculateJulianDay(birth);

    // Moon calculations
    const moonMeanLongitude = calculateMoonMeanLongitude(jd);
    const moonMeanAnomaly = calculateMoonMeanAnomaly(jd);
    const equationOfCenter = calculateMoonEquationOfCenter(moonMeanAnomaly);
    const moonTrueLongitude = (moonMeanLongitude + equationOfCenter) % 360;

    // Convert to sidereal
    const ayanamsha = calculateAyanamsha(jd);
    const siderealMoonLongitude = (moonTrueLongitude - ayanamsha + 360) % 360;

    // Each Nakshatra = 13° 20' = 13.3333 degrees
    const nakshatraIndex = Math.floor(siderealMoonLongitude / 13.3333333333);
    const nakshatra = NAKSHATRAS[Math.min(nakshatraIndex, 26)];

    // Calculate pada (quarter) within Nakshatra
    const nakshatraStart = nakshatraIndex * 13.3333333333;
    const positionInNakshatra = siderealMoonLongitude - nakshatraStart;
    const pada = Math.floor(positionInNakshatra / 3.3333333333) + 1; // 1-4

    return {
        name: nakshatra.name,
        lord: nakshatra.lord,
        symbol: nakshatra.symbol,
        degrees: nakshatra.degrees,
        luckyNumber: nakshatra.luckyNumber,
        color: nakshatra.color,
        gemstone: nakshatra.gemstone,
        pada: Math.min(pada, 4),
        moonSiderealLongitude: Math.round(siderealMoonLongitude * 10000) / 10000,
        positionInNakshatra: Math.round(positionInNakshatra * 10000) / 10000
    };
}

/**
 * Get next birthday date
 */
function getNextBirthday(birth, compare) {
    const thisYearBirthday = new Date(compare.getFullYear(), birth.getMonth(), birth.getDate(), birth.getHours(), birth.getMinutes(), birth.getSeconds());
    const nextYearBirthday = new Date(compare.getFullYear() + 1, birth.getMonth(), birth.getDate(), birth.getHours(), birth.getMinutes(), birth.getSeconds());
    return thisYearBirthday > compare ? thisYearBirthday : nextYearBirthday;
}

/**
 * Calculate life milestones
 */
function calculateMilestones(birth, compare) {
    const milestones = [];
    const now = compare;

    const dayMilestones = [100, 1000, 5000, 10000, 15000, 20000, 25000, 30000];
    dayMilestones.forEach(days => {
        const date = new Date(birth.getTime() + days * 24 * 60 * 60 * 1000);
        if (date > now) milestones.push({ type: 'days', value: days, date: formatDate(date), label: `${days.toLocaleString()} Days` });
    });

    const weekMilestones = [100, 500, 1000];
    weekMilestones.forEach(weeks => {
        const date = new Date(birth.getTime() + weeks * 7 * 24 * 60 * 60 * 1000);
        if (date > now) milestones.push({ type: 'weeks', value: weeks, date: formatDate(date), label: `${weeks} Weeks` });
    });

    const monthMilestones = [100, 250, 500, 1000];
    monthMilestones.forEach(months => {
        const date = new Date(birth.getFullYear() + Math.floor(months / 12), birth.getMonth() + (months % 12), birth.getDate());
        if (date > now) milestones.push({ type: 'months', value: months, date: formatDate(date), label: `${months} Months` });
    });

    const yearMilestones = [18, 21, 25, 30, 40, 50, 60, 65, 70, 75, 80, 90, 100];
    yearMilestones.forEach(years => {
        const date = new Date(birth.getFullYear() + years, birth.getMonth(), birth.getDate());
        if (date > now) milestones.push({ type: 'years', value: years, date: formatDate(date), label: `${years} Years` });
    });

    milestones.sort((a, b) => new Date(a.date) - new Date(b.date));
    return milestones.slice(0, 10);
}

/**
 * Format date as readable string
 */
function formatDate(date) {
    return `${dayNames[date.getDay()]}, ${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

/**
 * Calculate Nakshatra only
 */
export function calculateNakshatraOnly(birthDate, birthTime = '00:00') {
    const birth = new Date(`${birthDate}T${birthTime}:00`);
    const nakshatra = calculateNakshatra(birth);
    const rashi = calculateRashi(birth);
    return { nakshatra, rashi };
}

/**
 * Calculate Rashi only
 */
export function calculateRashiOnly(birthDate) {
    const birth = new Date(`${birthDate}T00:00:00`);
    return calculateRashi(birth);
}

/**
 * Get all Nakshatras data
 */
export function getAllNakshatras() {
    return NAKSHATRAS;
}

/**
 * Get all Rashis data
 */
export function getAllRashis() {
    return RASHIS;
}

// ============================================
// NODE.JS / COMMONJS COMPATIBILITY
// ============================================

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        calculateAge,
        calculateNakshatraOnly,
        calculateRashiOnly,
        getAllNakshatras,
        getAllRashis,
        NAKSHATRAS,
        RASHIS,
        MUHURTAS
    };
}

// ============================================
// BROWSER GLOBAL (if needed)
// ============================================

if (typeof window !== 'undefined') {
    window.AgeCalculatorAPI = {
        calculateAge,
        calculateNakshatraOnly,
        calculateRashiOnly,
        getAllNakshatras,
        getAllRashis
    };
}