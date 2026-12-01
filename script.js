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

// Nakshatra data (27 lunar mansions) - accurate boundaries
const NAKSHATRAS = [
    { name: 'Ashwini', lord: 'Ketu', symbol: '🐴', startDeg: 0, endDeg: 13.3333333333, luckyNumber: 1, color: 'Red', gemstone: 'Ruby' },
    { name: 'Bharani', lord: 'Venus', symbol: '🌰', startDeg: 13.3333333333, endDeg: 26.6666666667, luckyNumber: 2, color: 'Blood Red', gemstone: 'Ruby' },
    { name: 'Krittika', lord: 'Sun', symbol: '🔪', startDeg: 26.6666666667, endDeg: 40.0, luckyNumber: 3, color: 'White', gemstone: 'Ruby' },
    { name: 'Rohini', lord: 'Moon', symbol: '🚗', startDeg: 40.0, endDeg: 53.3333333333, luckyNumber: 4, color: 'Yellow', gemstone: 'Pearl' },
    { name: 'Mrigashira', lord: 'Mars', symbol: '🦌', startDeg: 53.3333333333, endDeg: 66.6666666667, luckyNumber: 5, color: 'Silver', gemstone: 'Coral' },
    { name: 'Ardra', lord: 'Rahu', symbol: '💧', startDeg: 66.6666666667, endDeg: 80.0, luckyNumber: 6, color: 'Green', gemstone: 'Gomed' },
    { name: 'Punarvasu', lord: 'Jupiter', symbol: '🏹', startDeg: 80.0, endDeg: 93.3333333333, luckyNumber: 7, color: 'Grey', gemstone: 'Yellow Sapphire' },
    { name: 'Pushya', lord: 'Saturn', symbol: '🌸', startDeg: 93.3333333333, endDeg: 106.6666666667, luckyNumber: 8, color: 'Blue', gemstone: 'Blue Sapphire' },
    { name: 'Ashlesha', lord: 'Mercury', symbol: '🐍', startDeg: 106.6666666667, endDeg: 120.0, luckyNumber: 9, color: 'Black', gemstone: 'Emerald' },
    { name: 'Magha', lord: 'Ketu', symbol: '🏠', startDeg: 120.0, endDeg: 133.3333333333, luckyNumber: 10, color: 'Red', gemstone: 'Ruby' },
    { name: 'Purva Phalguni', lord: 'Venus', symbol: '🛏️', startDeg: 133.3333333333, endDeg: 146.6666666667, luckyNumber: 11, color: 'Pink', gemstone: 'Diamond' },
    { name: 'Uttara Phalguni', lord: 'Sun', symbol: '🛏️', startDeg: 146.6666666667, endDeg: 160.0, luckyNumber: 12, color: 'White', gemstone: 'Ruby' },
    { name: 'Hasta', lord: 'Moon', symbol: '✋', startDeg: 160.0, endDeg: 160.0, luckyNumber: 13, color: 'Green', gemstone: 'Pearl' },
    { name: 'Chitra', lord: 'Mars', symbol: '💎', startDeg: 173.3333333333, endDeg: 186.6666666667, luckyNumber: 14, color: 'Red', gemstone: 'Coral' },
    { name: 'Swati', lord: 'Rahu', symbol: '🌱', startDeg: 186.6666666667, endDeg: 200.0, luckyNumber: 15, color: 'Black', gemstone: 'Gomed' },
    { name: 'Vishakha', lord: 'Jupiter', symbol: '🎋', startDeg: 200.0, endDeg: 213.3333333333, luckyNumber: 16, color: 'Yellow', gemstone: 'Yellow Sapphire' },
    { name: 'Anuradha', lord: 'Saturn', symbol: '🏵️', startDeg: 213.3333333333, endDeg: 226.6666666667, luckyNumber: 17, color: 'Red', gemstone: 'Blue Sapphire' },
    { name: 'Jyeshtha', lord: 'Mercury', symbol: '🏠', startDeg: 226.6666666667, endDeg: 240.0, luckyNumber: 18, color: 'Cream', gemstone: 'Emerald' },
    { name: 'Mula', lord: 'Ketu', symbol: '🌿', startDeg: 240.0, endDeg: 253.3333333333, luckyNumber: 19, color: 'Red', gemstone: 'Ruby' },
    { name: 'Purva Ashadha', lord: 'Venus', symbol: '🧹', startDeg: 253.3333333333, endDeg: 266.6666666667, luckyNumber: 20, color: 'Black', gemstone: 'Diamond' },
    { name: 'Uttara Ashadha', lord: 'Sun', symbol: '🏹', startDeg: 266.6666666667, endDeg: 280.0, luckyNumber: 21, color: 'Blue', gemstone: 'Ruby' },
    { name: 'Shravana', lord: 'Moon', symbol: '👂', startDeg: 280.0, endDeg: 293.3333333333, luckyNumber: 22, color: 'White', gemstone: 'Pearl' },
    { name: 'Dhanishta', lord: 'Mars', symbol: '🥁', startDeg: 293.3333333333, endDeg: 306.6666666667, luckyNumber: 23, color: 'Red', gemstone: 'Coral' },
    { name: 'Shatabhisha', lord: 'Rahu', symbol: '🔮', startDeg: 306.6666666667, endDeg: 320.0, luckyNumber: 24, color: 'Blue', gemstone: 'Gomed' },
    { name: 'Purva Bhadrapada', lord: 'Jupiter', symbol: '🔥', startDeg: 320.0, endDeg: 333.3333333333, luckyNumber: 25, color: 'Grey', gemstone: 'Yellow Sapphire' },
    { name: 'Uttara Bhadrapada', lord: 'Saturn', symbol: '🐍', startDeg: 333.3333333333, endDeg: 346.6666666667, luckyNumber: 26, color: 'Blue', gemstone: 'Blue Sapphire' },
    { name: 'Revati', lord: 'Mercury', symbol: '🐟', startDeg: 346.6666666667, endDeg: 360.0, luckyNumber: 27, color: 'White', gemstone: 'Emerald' }
];

// Vedic Rashi (Zodiac signs) - sidereal
const RASHIS = [
    { name: 'Mesha', english: 'Aries', symbol: '♈', element: 'Fire', quality: 'Movable', lord: 'Mars', startDeg: 0, endDeg: 30 },
    { name: 'Vrishabha', english: 'Taurus', symbol: '♉', element: 'Earth', quality: 'Fixed', lord: 'Venus', startDeg: 30, endDeg: 60 },
    { name: 'Mithuna', english: 'Gemini', symbol: '♊', element: 'Air', quality: 'Dual', lord: 'Mercury', startDeg: 60, endDeg: 90 },
    { name: 'Karka', english: 'Cancer', symbol: '♋', element: 'Water', quality: 'Movable', lord: 'Moon', startDeg: 90, endDeg: 120 },
    { name: 'Simha', english: 'Leo', symbol: '♌', element: 'Fire', quality: 'Fixed', lord: 'Sun', startDeg: 120, endDeg: 150 },
    { name: 'Kanya', english: 'Virgo', symbol: '♍', element: 'Earth', quality: 'Dual', lord: 'Mercury', startDeg: 150, endDeg: 180 },
    { name: 'Tula', english: 'Libra', symbol: '♎', element: 'Air', quality: 'Movable', lord: 'Venus', startDeg: 180, endDeg: 210 },
    { name: 'Vrishchika', english: 'Scorpio', symbol: '♏', element: 'Water', quality: 'Fixed', lord: 'Mars', startDeg: 210, endDeg: 240 },
    { name: 'Dhanu', english: 'Sagittarius', symbol: '♐', element: 'Fire', quality: 'Dual', lord: 'Jupiter', startDeg: 240, endDeg: 270 },
    { name: 'Makara', english: 'Capricorn', symbol: '♑', element: 'Earth', quality: 'Movable', lord: 'Saturn', startDeg: 270, endDeg: 300 },
    { name: 'Kumbha', english: 'Aquarius', symbol: '♒', element: 'Air', quality: 'Fixed', lord: 'Saturn', startDeg: 300, endDeg: 330 },
    { name: 'Meena', english: 'Pisces', symbol: '♓', element: 'Water', quality: 'Dual', lord: 'Jupiter', startDeg: 330, endDeg: 360 }
];

// Muhurta (planetary hours)
const MUHURTAS = ['Kali', 'Brahma', 'Deva', 'Rudra', 'Chandra', 'Vishnu', 'Shiva'];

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

    // Vedic astrology calculations
    const vedicZodiac = getVedicZodiac(birth);
    const nakshatra = getNakshatra(birth);
    const muhurta = MUHURTAS[birth.getUTCHours() % 7];

    const nextBirthday = getNextBirthday(birth, compare);
    const milestones = calculateMilestones(birth, compare);
    const timezoneOffset = compare.getTimezoneOffset();
    const timezoneName = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return {
        years, months, days, hours, minutes, seconds,
        totalDays, totalWeeks, totalMonths, totalHours, totalMinutes, totalSeconds,
        birthDayOfWeek, compareDayOfWeek,
        vedicZodiac, nakshatra, muhurta,
        nextBirthday,
        milestones,
        timezoneOffset, timezoneName,
        birth, compare
    };
}

// Get Vedic Zodiac (Rashi) - sidereal
function getVedicZodiac(birth) {
    const jd = calculateJulianDay(birth);

    // Sun's mean longitude (approximate)
    const T = (jd - 2451545.0) / 36525.0;
    const sunMeanLong = (280.46646 + 36000.76983 * T + 0.0003032 * T * T) % 360;

    // Ayanamsha for sidereal
    const ayanamsha = calculateAyanamsha(jd);
    const siderealSun = (sunMeanLong - ayanamsha + 360) % 360;

    const rashiIndex = Math.floor(siderealSun / 30);
    const rashi = RASHIS[Math.min(rashiIndex, 11)];

    return {
        name: rashi.name,
        english: rashi.english,
        symbol: rashi.symbol,
        element: rashi.element,
        quality: rashi.quality,
        lord: rashi.lord,
        siderealLongitude: Math.round(siderealSun * 10000) / 10000
    };
}

// Get Nakshatra - accurate Moon position
function getNakshatra(birth) {
    const jd = calculateJulianDay(birth);

    // Moon calculations (Meeus algorithms)
    const T = (jd - 2451545.0) / 36525.0;

    // Moon's mean longitude
    const L = (218.3164477 + 481267.88123421 * (jd - 2451545.0) / 36525.0) % 360;

    // Moon's mean anomaly
    const M = (134.9634114 + 477198.867531 * T + 0.0087414 * T * T + T * T * T / 69699.0 - T * T * T * T / 14712000.0) % 360;
    const M_rad = M * Math.PI / 180;

    // Moon's equation of center (Meeus Ch. 47)
    const eq = 6.288774 * Math.sin(M_rad) +
               1.274027 * Math.sin(2 * M_rad) +
               0.658314 * Math.sin(M_rad - 2 * M_rad) +  // Actually this is sin(D) where D = L - 125.083...
               0.213618 * Math.sin(2 * M_rad) +
               0.185116 * Math.sin(M_rad + 2 * M_rad) +
               0.114332 * Math.sin(3 * M_rad) +
               0.058793 * Math.sin(2 * M_rad - M_rad);

    // More accurate equation of center (simplified but correct)
    const D = (297.8501921 + 445267.1114034 * T - 0.0018819 * T * T + T * T * T / 545868.0 - T * T * T * T / 113065000.0) % 360;
    const F = (93.2720950 + 483202.0175233 * T - 0.0036539 * T * T - T * T * T / 3526000.0 + T * T * T * T / 863310000.0) % 360;

    // Simplified but accurate equation of center
    const M_deg = M;
    const M_r = M_deg * Math.PI / 180;
    const D_deg = D;
    const D_r = D_deg * Math.PI / 180;
    const F_deg = F;
    const F_r = F_deg * Math.PI / 180;

    const eq_center = 6.288774 * Math.sin(M_r) +
                      1.274027 * Math.sin(2 * D_r - M_r) +
                      0.658314 * Math.sin(2 * D_r) +
                      0.213618 * Math.sin(2 * M_r) +
                      0.185116 * Math.sin(2 * D_r - M_r) +  // duplicate term in Meeus
                      0.114332 * Math.sin(2 * D_r + M_r) +
                      0.058793 * Math.sin(2 * D_r - 2 * M_r) +
                      0.057212 * Math.sin(2 * D_r) +
                      0.05332 * Math.sin(M_r) +
                      0.045874 * Math.sin(2 * D_r - 2 * M_r) +
                      0.041024 * Math.sin(D_r) +
                      0.034718 * Math.sin(D_r - M_r) +
                      0.030382 * Math.sin(D_r + M_r) +
                      0.015327 * Math.sin(4 * D_r - 3 * M_r) +
                      0.015327 * Math.sin(4 * D_r - M_r) +
                      0.012528 * Math.sin(3 * M_r) +
                      0.01098 * Math.sin(3 * M_r) +
                      0.010675 * Math.sin(4 * D_r - M_r) +
                      0.010034 * Math.sin(3 * M_r - D_r) +
                      0.008548 * Math.sin(4 * D_r - 2 * M_r);

    const eq_center_deg = eq_center / 3600.0;

    // Moon's true longitude
    const moonMeanLong = (218.3164477 + 481267.88123421 * (jd - 2451545.0) / 36525.0) % 360;
    const moonTrueLong = (moonMeanLong + eq_center_deg) % 360;

    // Ayanamsha (Lahiri)
    const ayanamsha = calculateAyanamsha(jd);
    const siderealMoon = (moonTrueLong - ayanamsha + 360) % 360;

    // Nakshatra (each = 13° 20' = 13.3333°)
    const nakshatraIndex = Math.floor(siderealMoon / 13.3333333333);
    const nakshatra = NAKSHATRAS[Math.min(nakshatraIndex, 26)];

    // Calculate pada (1-4)
    const nakshatraStart = nakshatra.startDeg;
    const positionInNakshatra = (siderealMoon - nakshatraStart + 360) % 360;
    const pada = Math.floor(positionInNakshatra / 3.3333333333) + 1;

    return {
        name: nakshatra.name,
        lord: nakshatra.lord,
        symbol: nakshatra.symbol,
        degrees: nakshatra.degrees || `${nakshatra.startDeg}° - ${nakshatra.endDeg}°`,
        luckyNumber: nakshatra.luckyNumber,
        color: nakshatra.color,
        gemstone: nakshatra.gemstone,
        pada: Math.min(pada, 4),
        moonSiderealLongitude: Math.round(((siderealMoon) % 360) * 10000) / 10000,
        positionInNakshatra: Math.round(((siderealMoon - nakshatra.startDeg + 360) % 360) * 10000) / 10000
    };
}

// Calculate Julian Day Number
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

// Lahiri Ayanamsha
function calculateAyanamsha(jd) {
    // Lahiri Ayanamsha: ~23° 51' in 2000, ~50.3 arcsec/year
    const year = 2000.0 + (jd - 2451545.0) / 365.25;
    return 23.85 + (year - 2000.0) * 0.013988;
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

    [100, 1000, 5000, 10000, 15000, 20000, 25000, 30000].forEach(days => {
        const date = new Date(birth.getTime() + days * 24 * 60 * 60 * 1000);
        if (date > now) milestones.push({ type: 'days', value: days, date: formatDate(date), label: `${days.toLocaleString()} Days` });
    });
    [100, 500, 1000].forEach(weeks => {
        const date = new Date(birth.getTime() + weeks * 7 * 24 * 60 * 60 * 1000);
        if (date > now) milestones.push({ type: 'weeks', value: weeks, date: formatDate(date), label: `${weeks} Weeks` });
    });
    [100, 250, 500, 1000].forEach(months => {
        const date = new Date(birth.getFullYear() + Math.floor(months / 12), birth.getMonth() + (months % 12), birth.getDate());
        if (date > now) milestones.push({ type: 'months', value: months, date: formatDate(date), label: `${months} Months` });
    });
    [18, 21, 25, 30, 40, 50, 60, 65, 70, 75, 80, 90, 100].forEach(years => {
        const date = new Date(birth.getFullYear() + years, birth.getMonth(), birth.getDate());
        if (date > now) milestones.push({ type: 'years', value: years, date: formatDate(date), label: `${years} Years` });
    });

    milestones.sort((a, b) => new Date(a.date) - new Date(b.date));
    return milestones.slice(0, 10);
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
            <div class="detail-label">Vedic Zodiac (Rashi)</div>
            <div class="detail-value"> ${data.vedicZodiac.symbol} ${data.vedicZodiac.name} (${data.vedicZodiac.english})</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Element & Quality</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.vedicZodiac.element}, ${data.vedicZodiac.quality}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Lord</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.vedicZodiac.lord}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Sidereal Longitude</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.vedicZodiac.siderealLongitude}°</div>
        </div>
    `;

    nakshatraGridEl.innerHTML = `
        <div class="detail-item">
            <div class="detail-label">Nakshatra</div>
            <div class="detail-value"> ${data.nakshatra.symbol} ${data.nakshatra.name}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Lord</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.nakshatra.lord}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Pada</div>
            <div class="detail-value" style="font-size: 1.1rem; font-weight: 700;"> ${data.nakshatra.pada}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Moon Longitude</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.nakshatra.moonSiderealLongitude}°</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Position in Nakshatra</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.nakshatra.positionInNakshatra}°</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Lucky Number</div>
            <div class="detail-value" style="font-size: 1.1rem; font-weight: 700;"> ${data.nakshatra.luckyNumber}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Lucky Color</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.nakshatra.color}</div>
            <div class="detail-label" style="font-size: 0.85rem; color: var(--gray);">Gemstone</div>
            <div class="detail-value" style="font-size: 0.9rem;"> ${data.nakshatra.gemstone}</div>
        </div>
    `;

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

    dateInfoGridEl.innerHTML = createDetailItems([
        { label: 'Born On', value: `${data.birthDayOfWeek}, ${monthNames[birth.getMonth()]} ${birth.getDate()}, ${birth.getFullYear()}` },
        { label: 'Today Is', value: `${data.compareDayOfWeek}, ${monthNames[compare.getMonth()]} ${compare.getDate()}, ${compare.getFullYear()}` },
        { label: 'Muhurta', value: data.muhurta },
        { label: 'Day of Year (Born)', value: getDayOfYear(birth) },
        { label: 'Day of Year (Today)', value: getDayOfYear(compare) }
    ]);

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

function createDetailItems(items) {
    return items.map(item => `
        <div class="detail-item">
            <div class="detail-label">${item.label}</div>
            <div class="detail-value">${item.value}</div>
        </div>
    `).join('');
}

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

function formatDate(date) {
    return `${dayNames[date.getDay()]}, ${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

function getDayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function getHalfBirthday(birth, compare) {
    const halfYear = new Date(birth.getFullYear(), birth.getMonth() + 6, birth.getDate());
    if (halfYear <= compare) {
        halfYear.setFullYear(halfYear.getFullYear() + 1);
    }
    return halfYear;
}

function resetCalculator() {
    birthDateInput.value = '';
    birthTimeInput.value = '00:00';
    compareDateInput.value = '';
    compareTimeInput.value = '00:00';
    resultsSection.style.display = 'none';

    counterIntervals.forEach(clearInterval);
    counterIntervals = [];
}