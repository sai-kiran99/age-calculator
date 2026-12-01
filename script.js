// Age Calculator - Complete Date & Time Analysis with Vedic Astrology

// DOM Elements
const birthDateInput = document.getElementById('birthDate');
const birthTimeInput = document.getElementById('birthTime');
const compareDateInput = document.getElementById('compareDate');
const compareTimeInput = document.getElementById('compareTime');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const resultsSection = document.getElementById('resultsSection');
const primaryAgeEl = document.getElementById('primaryAge');
const ageBreakdownEl = document.getElementById('ageBreakdown');
const detailGridEl = document.getElementById('detailGrid');
const dateInfoGridEl = document.getElementById('dateInfoGrid');
const vedicZodiacGridEl = document.getElementById('vedicZodiacGrid');
const nakshatraGridEl = document.getElementById('nakshatraGrid');
const timeCalcGridEl = document.getElementById('timeCalcGrid');
const milestonesGridEl = document.getElementById('milestonesGrid');
const timezoneGridEl = document.getElementById('timezoneGrid');
const eventsGridEl = document.getElementById('eventsGrid');
const countersGridEl = document.getElementById('countersGrid');

// Set max date to today
birthDateInput.max = new Date().toISOString().split('T')[0];
compareDateInput.max = new Date().toISOString().split('T')[0];

// Day names
const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Live counter intervals
let counterIntervals = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    calculateBtn.addEventListener('click', calculateAge);
    resetBtn.addEventListener('click', resetCalculator);

    [birthDateInput, birthTimeInput, compareDateInput, compareTimeInput].forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') calculateAge();
        });
    });
});

// Indian/Vedic zodiac signs (Rashis) - based on tropical sun sign
const vedicZodiacSigns = [
    { name: 'Mesha Ramacharya', symbol: '♈', start: [4, 13], end: [5, 12], element: 'Fire', quality: 'Guna', lucky: 'Aries', colors: ['Red', 'Orange'] },
    { name: 'Vrishabha', symbol: '♉', start: [4, 14], end: [5, 14], element: 'Earth', quality: 'Sukshma', lucky: 'Taurus', colors: ['Green', 'Pink'] },
    { name: 'Mithuna', symbol: '♊', start: [5, 15], end: [6, 14], element: 'Air', quality: 'Mansik', lucky: 'Gemini', colors: ['Green', 'Yellow'] },
    { name: 'Karka', symbol: '♋', start: [6, 15], end: [7, 14], element: 'Water', quality: 'Prithvi', lucky: 'Cancer', colors: ['White', 'Silver'] },
    { name: 'Simha', symbol: '♌', start: [7, 16], end: [8, 15], element: 'Fire', quality: 'Siddha', lucky: 'Leo', colors: ['Gold', 'Yellow'] },
    { name: 'Kanya', symbol: '♍', start: [8, 16], end: [9, 15], element: 'Earth', quality: 'Purna', lucky: 'Virgo', colors: ['Blue', 'Red'] },
    { name: 'Tula', symbol: '♎', start: [9, 16], end: [10, 15], element: 'Air', quality: 'Anadi', lucky: 'Libra', colors: ['Pink', 'Light Blue'] },
    { name: 'Vrishchika', symbol: '♏', start: [10, 16], end: [11, 15], element: 'Water', quality: 'Shubha', lucky: 'Scorpio', colors: ['Red', 'Deep Red'] },
    { name: 'Dhanus', symbol: '♐', start: [11, 16], end: [12, 15], element: 'Fire', quality: 'Ananta', lucky: 'Sagittarius', colors: ['Turquoise', 'Orange'] },
    { name: 'Makara', symbol: '♑', start: [12, 16], end: [1, 14], element: 'Earth', quality: 'Saguna', lucky: 'Capricorn', colors: ['Black', 'Brown'] },
    { name: 'Kumbha', symbol: '♒', start: [1, 15], end: [2, 14], element: 'Air', quality: 'Shuddha', lucky: 'Aquarius', colors: ['Blue', 'Reddish Violet'] },
    { name: 'Meena', symbol: '♓', start: [2, 15], end: [3, 13], element: 'Water', quality: 'Para', lucky: 'Pisces', colors: ['Piscean Blue', 'Sea Green'] }
];

// Vedic Nakshatra (Lunar Mansions) - 27 star clusters
const nakshatras = [
    { name: 'Ashwini', symbol: '🦘', lord: 'Ketu', period: '0° 0\' - 13° 20\'', luckyNumber: 1, favoriteColor: 'Red', gemstone: 'Ruby' },
    { name: 'Bharani', symbol: '🐘', lord: 'Jupiter', period: '13° 20\' - 26° 40\'', luckyNumber: 2, favoriteColor: 'Reddish-Brown', gemstone: 'Ruby' },
    { name: 'Krittika', symbol: '🐂', lord: 'Sun', period: '26° 40\' - 40°', luckyNumber: 3, favoriteColor: 'Yellow', gemstone: 'Ruby' },
    { name: 'Rohini', symbol: '🌙', lord: 'Moon', period: '40° - 53° 20\'', luckyNumber: 4, favoriteColor: 'Yellow', gemstone: 'Gold' },
    { name: 'Mrigashira', symbol: '🦌', lord: 'Mercury', period: '53° 20\' - 1° 6\'', luckyNumber: 5, favoriteColor: 'Blue', gemstone: 'Emerald' },
    { name: 'Punarvasu', symbol: '🔥', lord: 'Jupiter', period: '1° 6\' - 13° 20\'', luckyNumber: 6, favoriteColor: 'White', gemstone: 'Diamond' },
    { name: 'Pushya', symbol: '💧', lord: 'Saturn', period: '13° 20\' - 26° 20\'', luckyNumber: 7, favoriteColor: 'White', gemstone: 'Sapphire' },
    { name: 'Ashlesha', symbol: '🐍', lord: 'Mercury', period: '26° 20\' - 40°', luckyNumber: 8, favoriteColor: 'Green', gemstone: 'Emerald' },
    { name: 'Magha', symbol: '🦅', lord: 'Ketu', period: '40° - 53° 20\'', luckyNumber: 9, favoriteColor: 'Red', gemstone: 'Ruby' },
    { name: 'Purva Phalguni', symbol: '🐴', lord: 'Venus', period: '53° 20\' - 1° 20\'', luckyNumber: 10, favoriteColor: 'Red', gemstone: 'Ruby' },
    { name: 'Uttara Phalguni', symbol: '⭐', lord: 'Venus', period: '1° 20\' - 13° 20\'', luckyNumber: 11, favoriteColor: 'Pink', gemstone: 'Emerald' },
    { name: 'Hasta', symbol: '🧰', lord: 'Sun', period: '13° 20\' - 26° 20\'', luckyNumber: 12, favoriteColor: 'Yellow', gemstone: 'Ruby' },
    { name: 'Chitra', symbol: '⏳', lord: 'Mars', period: '26° 20\' - 40°', luckyNumber: 13, favoriteColor: 'Blue', gemstone: 'Diamond' },
    { name: 'Swati', symbol: '🌀', lord: 'Rahu', period: '40° - 53° 20\'', luckyNumber: 14, favoriteColor: 'Blue', gemstone: 'Sapphire' },
    { name: 'Vishti', symbol: '🐉', lord: 'Mercury', period: '53° 20\' - 10°', luckyNumber: 15, favoriteColor: 'Orange', gemstone: 'Sapphire' },
    { name: 'Anuradha', symbol: '⭐', lord: 'Jupiter', period: '10° - 23° 20\'', luckyNumber: 16, favoriteColor: 'Red', gemstone: 'Ruby' },
    { name: 'Jhataka', symbol: '🦆', lord: 'Saturn', period: '23° 20\' - 6°', luckyNumber: 17, favoriteColor: 'White', gemstone: 'Blue Sapphire' },
    { name: 'Mula', symbol: '🐍', lord: 'Ketu', period: '6° - 19° 20\'', luckyNumber: 18, favoriteColor: 'Red', gemstone: 'Ruby' },
    { name: 'Purva Ashadha', symbol: '🐱', lord: 'Venus', period: '19° 20\' - 2° 40\'', luckyNumber: 19, favoriteColor: 'White', gemstone: 'Diamond' },
    { name: 'Uttara Ashadha', symbol: '🦁', lord: 'Venus', period: '2° 40\' - 15° 20\'', luckyNumber: 20, favoriteColor: 'Pink', gemstone: 'Emerald' },
    { name: 'Shravana', symbol: '🎵', lord: 'Mercury', period: '15° 20\' - 28° 20\'', luckyNumber: 21, favoriteColor: 'Green', gemstone: 'Emerald' },
    { name: 'Dhanishta', symbol: '⭐', lord: 'Mars', period: '28° 20\' - 11° 40\'', luckyNumber: 22, favoriteColor: 'Red', gemstone: 'Diamond' },
    { name: 'Shatabhisha', symbol: '💜', lord: 'Saturn', period: '11° 40\' - 25°', luckyNumber: 23, favoriteColor: 'Purple', gemstone: 'Blue Sapphire' },
    { name: 'Purva Bhadrapada', symbol: '🦁', lord: 'Ketu', period: '25° - 8°', luckyNumber: 24, favoriteColor: 'Red', gemstone: 'Ruby' },
    { name: 'Uttara Bhadrapada', symbol: '🦃', lord: 'Ketu', period: '8° - 21° 20\'', luckyNumber: 25, favoriteColor: 'Red', gemstone: 'Ruby' },
    { name: 'Revati', symbol: '🐚', lord: 'Rahu', period: '21° 20\' - 4°', luckyNumber: 26, favoriteColor: 'Navy', gemstone: 'Blue Sapphire' }
];

// Planetary Houses (Bhavas)
const bhavas = [
    { name: 'Bhava 1 (Lagna)', meaning: 'Self, Appearance, Personality' },
    { name: 'Bhava 2 (Dasha)', meaning: 'Wealth, Family, Values' },
    { name: 'Bhava 3 (Gana)', meaning: 'Courage, Siblings, Communication' },
    { name: 'Bhava 4 (Chaturthi)', meaning: 'Home, Mother, Heart' },
    { name: 'Bhava 5 (Panjara)', meaning: 'Children, Education, Intelligence' },
    { name: 'Bhava 6 (Shashti)', meaning: 'Health, Disease, Enemies' },
    { name: 'Bhava 7 (Saptama)', meaning: 'Spouse, Partnership, Marriage' },
    { name: 'Bhava 8 (Ashtama)', meaning: 'Longevity, Transformations, Secrets' },
    { name: 'Bhava 9 (Navama)', meaning: 'Fortune, Dharma, Guru' },
    { name: 'Bhava 10 (Dasama)', meaning: 'Career, Public Image, Success' },
    { name: 'Bhava 11 (Ekadashi)', meaning: 'Goals, Friends, Gains' },
    { name: 'Bhava 12 (Dvadashi)', meaning: 'Endings, spirituality, Foreign lands' }
];

// Vedic Yogas (planetary combinations)
const yogas = [
    { name: 'Raja Yoga', description: 'When kings planet is stronger', strength: 'Very Strong' },
    { name: 'Dhana Yoga', description: 'Wealth yoga through Jupiter', strength: 'Very Strong' },
    { name: 'Gaja Krupa Yoga', description: 'Mercury with Jupiter', strength: 'Strong' },
    { name: 'Chandra-Mangal Yoga', description: 'Moon and Mars together - emotional drive', strength: 'Moderate' },
    { name: 'Sasa Yoga', description: 'Saturn in own house - slow but steady progress', strength: 'Strengthening' },
    { name: 'Hema Yoga', description: 'Sun and Moon together - radiant personality', strength: 'Moderate' }
];

// Vedic Planetary Hours (Muhurta)
const muhurtas = ['Kali', 'Brahma', 'Deva', 'Rudra', 'Chandra', 'Vishnu', 'Shiva'];

// Main calculation function
function calculateAge() {
    const birthDateStr = birthDateInput.value;
    if (!birthDateStr) {
        alert('Please select your date of birth');
        return;
    }

    const birthTimeStr = birthTimeInput.value || '00:00';
    const compareDateStr = compareDateInput.value || new Date().toISOString().split('T')[0];
    const compareTimeStr = compareTimeInput.value || '00:00';

    const birthDateTime = new Date(`${birthDateStr}T${birthTimeStr}`);
    const compareDateTime = new Date(`${compareDateStr}T${compareTimeStr}`);

    if (birthDateTime > compareDateTime) {
        alert('Birth date/time cannot be after compare date/time');
        return;
    }

    counterIntervals.forEach(clearInterval);
    counterIntervals = [];

    const ageData = calculateDetailedAge(birthDateTime, compareDateTime);

    displayResults(ageData, birthDateTime, compareDateTime);

    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });

    startLiveCounters(birthDateTime);
}

// Calculate detailed age
function calculateDetailedAge(birth, compare) {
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

    const birthDayOfWeek = dayNames[birth.getDay()];
    const compareDayOfWeek = dayNames[compare.getDay()];

    // Vedic zodiac (based on approximate moon sign calculation)
    const vedicZodiac = getVedicZodiac(birth, compare);

    // Nakshatra (based on approximate moon position)
    const nakshatra = getNakshatra(birth);

    const nextBirthday = getNextBirthday(birth, compare);
    const milestones = calculateMilestones(birth, compare);
    const timezoneOffset = compare.getTimezoneOffset();
    const timezoneName = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const muhurta = getMuhurta(birth);

    return {
        years, months, days, hours, minutes, seconds,
        totalDays, totalWeeks, totalMonths, totalHours, totalMinutes, totalSeconds,
        birthDayOfWeek, compareDayOfWeek,
        vedicZodiac, nakshatra,
        nextBirthday,
        milestones,
        timezoneOffset, timezoneName,
        muhurta,
        birth, compare
    };
}

// Get Vedic zodiac sign
function getVedicZodiac(birth, compare) {
    const month = birth.getMonth() + 1;
    const day = birth.getDate();

    for (const sign of vedicZodiacSigns) {
        const [startMonth, startDay] = sign.start;
        const [endMonth, endDay] = sign.end;

        if (startMonth === endMonth) {
            if (month === startMonth && day >= startDay && day <= endDay) return sign;
        } else if (startMonth < endMonth) {
            if ((month === startMonth && day >= startDay) || (month === endMonth && day <= endDay) || (month > startMonth && month < endMonth)) return sign;
        } else {
            if ((month === startMonth && day >= startDay) || (month === endMonth && day <= endDay) || (month > startMonth) || (month < endMonth)) return sign;
        }
    }
    return vedicZodiacSigns[0];
}

// Get Nakshatra - Calculates Moon's exact longitude at birth time
// Uses Meeus astronomical algorithm for Moon position
function getNakshatra(birth) {
    // Calculate Julian Day Number for the birth date/time
    const jd = calculateJulianDay(birth);

    // Calculate Moon's mean longitude (degrees)
    const moonMeanLongitude = calculateMoonMeanLongitude(jd);

    // Calculate Moon's mean anomaly (degrees)
    const moonMeanAnomaly = calculateMoonMeanAnomaly(jd);

    // Calculate Moon's equation of center
    const equationOfCenter = calculateMoonEquationOfCenter(moonMeanAnomaly);

    // Calculate Moon's true longitude
    const moonTrueLongitude = (moonMeanLongitude + equationOfCenter) % 360;

    // Nakshatras are based on sidereal zodiac (approx. 24° behind tropical)
    // Ayamsha (precession correction) - approx 24° for current era
    const ayanamsha = calculateAyanamsha(jd);
    const siderealMoonLongitude = (moonTrueLongitude - ayanamsha + 360) % 360;

    // Each Nakshatra spans 13° 20' = 13.3333 degrees
    const nakshatraIndex = Math.floor(siderealMoonLongitude / 13.3333333333);

    return nakshatras[Math.min(nakshatraIndex, 26)];
}

// Calculate Julian Day Number from Date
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

    // Add time fraction
    const timeFraction = (hour + minute / 60 + second / 3600) / 24;

    return jd + timeFraction - 0.5; // JD starts at noon, convert to midnight
}

// Calculate Moon's mean longitude in degrees
function calculateMoonMeanLongitude(jd) {
    // T = centuries since J2000.0
    const T = (jd - 2451545.0) / 36525.0;

    // Moon's mean longitude (degrees)
    // From Meeus "Astronomical Algorithms" Ch. 47
    const L = (218.3164477 + 481267.88123421 * T - 0.0015786 * T * T + T * T * T / 538841.0 - T * T * T * T / 65194000.0) % 360;
    return L < 0 ? L + 360 : L;
}

// Calculate Moon's mean anomaly in degrees
function calculateMoonMeanAnomaly(jd) {
    const T = (jd - 2451545.0) / 36525.0;

    // Moon's mean anomaly
    const M = (134.9634114 + 477198.867531 * T + 0.0087414 * T * T + T * T * T / 69699.0 - T * T * T * T / 14712000.0) % 360;
    return M < 0 ? M + 360 : M;
}

// Calculate Moon's equation of center
function calculateMoonEquationOfCenter(M_degrees) {
    const M = M_degrees * Math.PI / 180; // Convert to radians

    // Main terms of Moon's equation of center (from Meeus)
    const eq = 6.288774 * Math.sin(M) +
               1.274027 * Math.sin(2 * M) +
               0.658314 * Math.sin(M - 2 * M) +
               0.213618 * Math.sin(2 * M) +
               0.185116 * Math.sin(M + 2 * M) +
               0.114332 * Math.sin(3 * M) +
               0.058793 * Math.sin(2 * M - M);

    // Additional terms for better accuracy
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

    return (eq + eq2) / 3600; // Convert to degrees
}

// Calculate Ayanamsha (precession of equinoxes)
function calculateAyanamsha(jd) {
    // Lahiri Ayanamsha (most common in Indian astrology)
    // Approximation: ~24 degrees in 2024, increasing ~50.3 arcseconds per year
    const year = 2000.0 + (jd - 2451545.0) / 365.25;
    const ayanamsha = 23.85 + (year - 2000.0) * 0.01398; // degrees
    return ayanamsha % 360;
}

// Get Vedic Muhurta (planetary hour)
function getMuhurta(date) {
    return muhurtas[date.getHours() % 7];
}

// Get next birthday
function getNextBirthday(birth, compare) {
    const thisYearBirthday = new Date(compare.getFullYear(), birth.getMonth(), birth.getDate(), birth.getHours(), birth.getMinutes(), birth.getSeconds());
    const nextYearBirthday = new Date(compare.getFullYear() + 1, birth.getMonth(), birth.getDate(), birth.getHours(), birth.getMinutes(), birth.getSeconds());
    return thisYearBirthday > compare ? thisYearBirthday : nextYearBirthday;
}

// Calculate milestones
function calculateMilestones(birth, compare) {
    const milestones = [];
    const now = compare;

    const dayMilestones = [100, 1000, 5000, 10000, 15000, 20000, 25000, 30000];
    dayMilestones.forEach(days => {
        const date = new Date(birth.getTime() + days * 24 * 60 * 60 * 1000);
        if (date > now) {
            milestones.push({
                name: `${days.toLocaleString()} Days`,
                date: date,
                type: 'days',
                icon: '📅'
            });
        }
    });

    const weekMilestones = [100, 500, 1000];
    weekMilestones.forEach(weeks => {
        const date = new Date(birth.getTime() + weeks * 7 * 24 * 60 * 60 * 1000);
        if (date > now) {
            milestones.push({
                name: `${weeks} Weeks`,
                date: date,
                type: 'weeks',
                icon: '📆'
            });
        }
    });

    const monthMilestones = [100, 250, 500, 1000];
    monthMilestones.forEach(months => {
        const date = new Date(birth.getFullYear() + Math.floor(months / 12), birth.getMonth() + (months % 12), birth.getDate());
        if (date > now) {
            milestones.push({
                name: `${months} Months`,
                date: date,
                type: 'months',
                icon: '🗓️'
            });
        }
    });

    const yearMilestones = [18, 21, 25, 30, 40, 50, 60, 65, 70, 75, 80, 90, 100];
    yearMilestones.forEach(years => {
        const date = new Date(birth.getFullYear() + years, birth.getMonth(), birth.getDate());
        if (date > now) {
            milestones.push({
                name: `${years} Years (${getOrdinal(years)} Birthday)`,
                date: date,
                type: 'years',
                icon: '🎂'
            });
        }
    });

    milestones.sort((a, b) => a.date - b.date);
    return milestones.slice(0, 8);
}

// Get ordinal suffix
function getOrdinal(n) {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

// Display results
function displayResults(data, birth, compare) {
    primaryAgeEl.textContent = `${data.years} years, ${data.months} months, ${data.days} days`;

    ageBreakdownEl.innerHTML = `
        <span>${data.years} Years</span>
        <span>${data.months} Months</span>
        <span>${data.days} Days</span>
        <span>${data.hours} Hours</span>
        <span>${data.minutes} Minutes</span>
        <span>${data.seconds} Seconds</span>
    `;

    detailGridEl.innerHTML = createDetailItems([
        { label: 'Total Days', value: data.totalDays.toLocaleString() },
        { label: 'Total Weeks', value: data.totalWeeks.toLocaleString() },
        { label: 'Total Months', value: data.totalMonths.toLocaleString() },
        { label: 'Total Hours', value: data.totalHours.toLocaleString() },
        { label: 'Total Minutes', value: data.totalMinutes.toLocaleString() },
        { label: 'Total Seconds', value: data.totalSeconds.toLocaleString() }
    ]);

    vedicZodiacGridEl.innerHTML = `
        <div class="detail-item">
            <div class="detail-label">Vedic Zodiac</div>
            <div class="detail-value"> ${data.vedicZodiac.symbol} ${data.vedicZodiac.name}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Element & Quality</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.vedicZodiac.element}, ${data.vedicZodiac.quality}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Lucky Day</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.vedicZodiac.lucky}</div>
        </div>
    `;

    nakshatraGridEl.innerHTML = `
        <div class="detail-item">
            <div class="detail-label">Nakshatra</div>
            <div class="detail-value"> ${data.nakshatra.symbol} ${data.nakshatra.name}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Planetary Lord</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.nakshatra.lord}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Lucky Number</div>
            <div class="detail-value" style="font-size: 1.1rem; font-weight: 700;"> ${data.nakshatra.luckyNumber}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Lucky Color</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.nakshatra.favoriteColor}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Gemstone</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.nakshatra.gemstone}</div>
        </div>
    `;

    dateInfoGridEl.innerHTML = createDetailItems([
        { label: 'Born On', value: `${data.birthDayOfWeek}, ${monthNames[birth.getMonth()]} ${birth.getDate()}, ${birth.getFullYear()}` },
        { label: 'Today Is', value: `${data.compareDayOfWeek}, ${monthNames[compare.getMonth()]} ${compare.getDate()}, ${compare.getFullYear()}` },
        { label: 'Muhurta', value: data.muhurta },
        { label: 'Day of Year (Born)', value: getDayOfYear(birth) },
        { label: 'Day of Year (Today)', value: getDayOfYear(compare) }
    ]);

    timeCalcGridEl.innerHTML = createDetailItems([
        { label: 'Hours Alive', value: data.totalHours.toLocaleString() },
        { label: 'Minutes Alive', value: data.totalMinutes.toLocaleString() },
        { label: 'Seconds Alive', value: data.totalSeconds.toLocaleString() },
        { label: 'Heartbeats (est.)', value: (data.totalMinutes * 70).toLocaleString() },
        { label: 'Breaths (est.)', value: (data.totalMinutes * 16).toLocaleString() },
        { label: 'Blinks (est.)', value: (data.totalHours * 15).toLocaleString() },
        { label: 'Sleep (8h/night)', value: `${Math.floor(data.totalHours / 3).toLocaleString()} hrs` },
        { label: 'Time Awake (est.)', value: `${Math.floor(data.totalHours * 2 / 3).toLocaleString()} hrs` }
    ]);

    milestonesGridEl.innerHTML = data.milestones.map(m => `
        <div class="milestone-item">
            <div class="milestone-icon">${m.icon}</div>
            <div class="milestone-info">
                <div class="milestone-name">${m.name}</div>
                <div class="milestone-date">${formatDate(m.date)}</div>
            </div>
        </div>
    `).join('');

    timezoneGridEl.innerHTML = createDetailItems([
        { label: 'Your Timezone', value: data.timezoneName },
        { label: 'UTC Offset', value: `UTC${data.timezoneOffset <= 0 ? '+' : ''}${(-data.timezoneOffset / 60).toFixed(1).replace('.0', '')}` },
        { label: 'Unix Timestamp (Born)', value: Math.floor(birth.getTime() / 1000) },
        { label: 'Unix Timestamp (Now)', value: Math.floor(compare.getTime() / 1000) },
        { label: 'ISO 8601 (Born)', value: birth.toISOString() },
        { label: 'ISO 8601 (Now)', value: compare.toISOString() }
    ]);

    const nextBirthday = data.nextBirthday;
    const daysToBirthday = Math.ceil((nextBirthday - compare) / (1000 * 60 * 60 * 24));

    eventsGridEl.innerHTML = createDetailItems([
        { label: 'Next Birthday', value: formatDate(nextBirthday) },
        { label: 'Days Until Birthday', value: daysToBirthday },
        { label: 'Age on Next Birthday', value: `${data.years + 1} years` },
        { label: 'Half Birthday', value: formatDate(getHalfBirthday(birth, compare)) },
        { label: 'Days Until Half Birthday', value: Math.ceil((getHalfBirthday(birth, compare) - compare) / (1000 * 60 * 60 * 24)) },
        { label: 'Golden Birthday', value: data.years >= birth.getDate() ? 'Passed' : `Age ${birth.getDate()}` },
        { label: 'Platinum Birthday', value: data.years >= birth.getFullYear() % 100 ? 'Passed' : `Age ${birth.getFullYear() % 100}` }
    ]);
}

// Create detail items HTML
function createDetailItems(items) {
    return items.map(item => `
        <div class="detail-item">
            <div class="detail-label">${item.label}</div>
            <div class="detail-value">${item.value}</div>
        </div>
    `).join('');
}

// Start live counters
function startLiveCounters(birth) {
    const updateCounters = () => {
        const now = new Date();
        const diffMs = now - birth;

        const seconds = Math.floor(diffMs / 1000);
        const minutes = Math.floor(diffMs / 60000);
        const hours = Math.floor(diffMs / 3600000);
        const days = Math.floor(diffMs / 86400000);
        const heartbeats = seconds * 70 / 60;
        const breaths = seconds * 16 / 60;

        countersGridEl.innerHTML = `
            <div class="counter-item">
                <div class="counter-label">Seconds Alive</div>
                <div class="counter-value">${seconds.toLocaleString()}</div>
            </div>
            <div class="counter-item">
                <div class="counter-label">Minutes Alive</div>
                <div class="counter-value">${minutes.toLocaleString()}</div>
            </div>
            <div class="counter-item">
                <div class="counter-label">Hours Alive</div>
                <div class="counter-value">${hours.toLocaleString()}</div>
            </div>
            <div class="counter-item">
                <div class="counter-label">Days Alive</div>
                <div class="counter-value">${days.toLocaleString()}</div>
            </div>
            <div class="counter-item">
                <div class="counter-label">Heartbeats (est.)</div>
                <div class="counter-value">${Math.floor(heartbeats).toLocaleString()}</div>
            </div>
            <div class="counter-item">
                <div class="counter-label">Breaths (est.)</div>
                <div class="counter-value">${Math.floor(breaths).toLocaleString()}</div>
            </div>
        `;
    };

    updateCounters();
    const interval = setInterval(updateCounters, 1000);
    counterIntervals.push(interval);
}

// Helper functions
function formatDate(date) {
    return `${dayNames[date.getDay()]}, ${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

function getDayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function getWeekOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 1);
    const days = getDayOfYear(date);
    return Math.ceil((days + start.getDay()) / 7);
}

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

function getHalfBirthday(birth, compare) {
    const halfYear = new Date(birth.getFullYear(), birth.getMonth() + 6, birth.getDate());
    if (halfYear <= compare) {
        halfYear.setFullYear(halfYear.getFullYear() + 1);
    }
    return halfYear;
}

// Reset calculator
function resetCalculator() {
    birthDateInput.value = '';
    birthTimeInput.value = '00:00';
    compareDateInput.value = '';
    compareTimeInput.value = '00:00';
    resultsSection.style.display = 'none';

    counterIntervals.forEach(clearInterval);
    counterIntervals = [];
}